'use client';

import { useState, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetActStopList, useUpdateActStopList } from '../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import type { GetActStopListParams } from '../api/expertActivities';

export interface SearchType {
    searchValue: string;
    sortCount: '10개' | '20개' | '40개';
    sortType: '등록일시' | '이름' | '소속' | '상태';
    sortOption: '내림차순' | '오름차순';
    type: '전체' | '이름' | '소속';
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortType: '등록일시',
    sortOption: '내림차순',
    type: '전체',
};

const SORT_COUNT_MAP: Record<SearchType['sortCount'], number> = {
    '10개': 10,
    '20개': 20,
    '40개': 40,
};

const SORT_FIELD_MAP: Record<SearchType['sortType'], 'REG_DD' | 'NM' | 'UNIT' | 'STU'> = {
    '등록일시': 'REG_DD',
    '이름': 'NM',
    '소속': 'UNIT',
    '상태': 'STU',
};

const SORT_DIRECTION_MAP: Record<SearchType['sortOption'], 'ASC' | 'DESC'> = {
    '내림차순': 'DESC',
    '오름차순': 'ASC',
};

const SEARCH_FIELD_MAP: Record<Exclude<SearchType['type'], '전체'>, 'nm' | 'unit'> = {
    '이름': 'nm',
    '소속': 'unit',
};

const ActivitySuspension = () => {
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [submittedFilters, setSubmittedFilters] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    const pageSize = SORT_COUNT_MAP[submittedFilters.sortCount];
    const orderBy = SORT_FIELD_MAP[submittedFilters.sortType];
    const orderDir = SORT_DIRECTION_MAP[submittedFilters.sortOption];
    const trimmedKeyword = submittedFilters.searchValue.trim();
    const searchFieldKey = submittedFilters.type === '전체' ? undefined : SEARCH_FIELD_MAP[submittedFilters.type];

    const queryParams = useMemo<GetActStopListParams>(() => {
        const base: GetActStopListParams = {
            page: currentPage - 1,
            size: pageSize,
            orderBy,
            orderDir,
        };

        if (!trimmedKeyword) {
            return base;
        }

        if (searchFieldKey) {
            return {
                ...base,
                [searchFieldKey]: trimmedKeyword,
            };
        }

        return base;
    }, [currentPage, pageSize, orderBy, orderDir, trimmedKeyword, searchFieldKey]);

    const downloadParams = useMemo<Pick<GetActStopListParams, 'nm' | 'unit' | 'orderBy' | 'orderDir'>>(() => {
        const base: Pick<GetActStopListParams, 'orderBy' | 'orderDir'> = {
            orderBy,
            orderDir,
        };

        if (!trimmedKeyword) {
            return base;
        }

        if (searchFieldKey) {
            return {
                ...base,
                [searchFieldKey]: trimmedKeyword,
            };
        }

        return base;
    }, [orderBy, orderDir, trimmedKeyword, searchFieldKey]);

    const { data: actStopListData, isLoading, refetch } = useGetActStopList(queryParams);

    const updateMutation = useUpdateActStopList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const handleSearchChange = useCallback(<K extends keyof SearchType>(key: K, value: SearchType[K]) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    }, []);

    const onPageChange = (pageNumber: number) => {
        setSelectedRows([]);
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const filteredContent = useMemo(() => {
        const content = actStopListData?.content ?? [];
        if (!trimmedKeyword) {
            return content;
        }

        const keywordLower = trimmedKeyword.toLowerCase();

        if (searchFieldKey === 'nm') {
            return content.filter((item) => (item.nm || '').toLowerCase().includes(keywordLower));
        }

        if (searchFieldKey === 'unit') {
            return content.filter((item) => (item.unit || '').toLowerCase().includes(keywordLower));
        }

        return content.filter((item) => {
            const candidates = [item.nm, item.unit, item.pstn, item.eml];
            return candidates.some((value) => (value || '').toLowerCase().includes(keywordLower));
        });
    }, [actStopListData?.content, trimmedKeyword, searchFieldKey]);

    const onSaveReject = async () => {
        if (!rejectReason.trim()) {
            toast({
                title: '오류',
                description: '반려 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        if (selectedRows.length === 0) {
            toast({
                title: '안내',
                description: '선택된 항목이 없습니다.',
            });
            return;
        }

        if (selectedRows.length > 1) {
            toast({
                title: '안내',
                description: '반려는 한 건씩만 가능합니다.',
                variant: 'destructive',
            });
            return;
        }

        try {
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0],
                rejectReason: rejectReason,
                menuId: 'ACTIVITY_SUSPENSION',
                targetTable: 'ISE_TB_EXP_DROP_REQ',
                stuAfter: '03',
            });

            const result = await updateMutation.mutateAsync({
                actStopList: selectedRows.map((seq) => ({
                    stu: '03',
                    expDropReqSeq: seq,
                    apprDd: null,
                })),
            });

            const isSuccess = result?.resultMsg?.includes('성공') || result?.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result?.resultMsg || '반려 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setIsModalOpen(false);
                setSelectedRows([]);
                setRejectReason('');
                refetch();
            }
        } catch (error) {
            console.error('반려 실패:', error);
            toast({
                title: '오류',
                description: '반려 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    const onSubmit = () => {
        setSelectedRows([]);
        setSubmittedFilters({ ...searchState });
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION}?page=1`);
    };

    const totalCountFromServer = actStopListData?.totalElements || 0;
    const totalPagesFromServer = actStopListData?.totalPages || 0;
    const isClientFiltering = !searchFieldKey && !!trimmedKeyword;
    const displayTotalCount = isClientFiltering ? filteredContent.length : totalCountFromServer;
    const displayTotalPages = isClientFiltering ? Math.max(1, Math.ceil(filteredContent.length / pageSize)) : totalPagesFromServer;

    return (
        <>
            <Title>활동중지</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={filteredContent}
                isLoading={isLoading}
                totalCount={displayTotalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                downloadParams={downloadParams}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={displayTotalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
            />
            <ModalLayout title="반려 사유 입력" isOpen={isModalOpen} onClose={() => {
                setIsModalOpen(false);
                setRejectReason('');
            }}>
                <ReasonInputModal 
                    isOpen={isModalOpen} 
                    onClose={() => {
                        setIsModalOpen(false);
                        setRejectReason('');
                    }} 
                    onSave={onSaveReject}
                    reason={rejectReason}
                    onReasonChange={setRejectReason}
                />
            </ModalLayout>
        </>
    );
};

export default ActivitySuspension;
