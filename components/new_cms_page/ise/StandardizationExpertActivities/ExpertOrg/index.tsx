'use client';

import { useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetExpertsOrganMngList, useUpdateExpertsOrganMngList } from '../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '../../common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';

export interface SearchType {
    searchValue: string;
    sortCount: '10개' | '20개' | '40개';
    sortType: '등록일' | '이름' | '소속' | '상태';
    sortOption: '내림차순' | '오름차순';
    type: '전체' | '이름' | '소속';
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '20개',
    sortType: '등록일',
    sortOption: '내림차순',
    type: '전체',
};

const SORT_COUNT_MAP: Record<SearchType['sortCount'], number> = {
    '10개': 10,
    '20개': 20,
    '40개': 40,
};

const SORT_FIELD_MAP: Record<SearchType['sortType'], 'reqDd' | 'reqNm' | 'uptBefOrgNm' | 'stu'> = {
    '등록일': 'reqDd',
    '이름': 'reqNm',
    '소속': 'uptBefOrgNm',
    '상태': 'stu',
};

const SORT_DIRECTION_MAP: Record<SearchType['sortOption'], 'ASC' | 'DESC'> = {
    '내림차순': 'DESC',
    '오름차순': 'ASC',
};

const SEARCH_FIELD_MAP: Record<Exclude<SearchType['type'], '전체'>, 'reqNm' | 'uptBefOrgNm'> = {
    '이름': 'reqNm',
    '소속': 'uptBefOrgNm',
};

const ExpertOrg = () => {
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [submittedFilters, setSubmittedFilters] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const { toast } = useToast();

    // 전문가소속기관 목록 조회 (page는 0-based)
    const pageSize = SORT_COUNT_MAP[submittedFilters.sortCount];
    const sortField = SORT_FIELD_MAP[submittedFilters.sortType];
    const sortDirection = SORT_DIRECTION_MAP[submittedFilters.sortOption];
    const trimmedKeyword = submittedFilters.searchValue.trim();
    const searchFieldKey =
        submittedFilters.type === '전체' ? undefined : SEARCH_FIELD_MAP[submittedFilters.type];

    const queryParams = useMemo(() => {
        const baseParams: Record<string, unknown> = {
            page: currentPage - 1,
            size: pageSize,
            sort: [`${sortField},${sortDirection}`],
        };

        if (!trimmedKeyword) {
            return baseParams;
        }

        if (searchFieldKey) {
            baseParams[searchFieldKey] = trimmedKeyword;
        } else {
            baseParams.keyword = trimmedKeyword;
            baseParams.reqNm = trimmedKeyword;
            baseParams.uptBefOrgNm = trimmedKeyword;
        }

        return baseParams;
    }, [currentPage, pageSize, sortField, sortDirection, trimmedKeyword, searchFieldKey]);

    const { data: listData, isLoading } = useGetExpertsOrganMngList(queryParams);

    // 전문가소속기관 목록 수정
    const updateMutation = useUpdateExpertsOrganMngList();
    
    // 반려 사유 삽입
    const insertRejectReasonMutation = useInsertRejectReason();

    const handleSearchChange = <K extends keyof SearchType>(key: K, value: SearchType[K]) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const getCurrentTimestamp = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    const onPageChange = (pageNumber: number) => {
        setSelectedRows([]);
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // 승인 처리
    const onApprove = async () => {
        if (selectedRows.length === 0) {
            toast({
                title: '오류',
                description: '선택된 항목이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const isConfirmed = window.confirm('승인 하시겠습니까?');
        if (!isConfirmed) {
            return;
        }

        try {
            const updateList = selectedRows.map(id => ({
                expUnitOrgUptReqSeq: parseInt(id),
                stu: '02', // 승인
                apprDd: getCurrentTimestamp(),
            }));

            console.log('🟢 승인 요청 데이터:', { updateList });

            const result = await updateMutation.mutateAsync({
                updateList
            });

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');
            
            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
            }
        } catch (error) {
            console.error('승인 처리 실패:', error);
            toast({
                title: '오류',
                description: '승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    // 미승인 처리
    const onUnApprove = async () => {
        if (selectedRows.length === 0) {
            toast({
                title: '오류',
                description: '선택된 항목이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const isConfirmed = window.confirm('미승인 하시겠습니까?');
        if (!isConfirmed) {
            return;
        }

        try {
            const updateList = selectedRows.map(id => ({
                expUnitOrgUptReqSeq: parseInt(id),
                stu: '01', // 미승인
                apprDd: null,
            }));

            console.log('🟡 미승인 요청 데이터:', { updateList });

            const result = await updateMutation.mutateAsync({
                updateList
            });

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');
            
            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '미승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
            }
        } catch (error) {
            console.error('미승인 처리 실패:', error);
            toast({
                title: '오류',
                description: '미승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    // 반려 처리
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
                title: '오류',
                description: '선택된 항목이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        if (selectedRows.length > 1) {
            toast({
                title: '오류',
                description: '반려는 한 번에 하나의 항목만 선택할 수 있습니다.',
                variant: 'destructive',
            });
            return;
        }

        try {
            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetTable: 'TBL_EXP_UNIT_ORG_UPT_REQ',
                targetKey: selectedRows[0],
                rejectReason: rejectReason,
                stuBefore: '01', // 미승인
                stuAfter: '03', // 반려
            });

            // 2. 상태 업데이트
            const updateList = [{
                expUnitOrgUptReqSeq: parseInt(selectedRows[0]),
                stu: '03', // 반려
                apprDd: null,
            }];

            const result = await updateMutation.mutateAsync({
                updateList
            });

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '반려 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setIsModalOpen(false);
                setSelectedRows([]);
                setRejectReason('');
            }
        } catch (error) {
            console.error('반려 처리 실패:', error);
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
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG}?page=1`);
    };

    const filteredContent = useMemo(() => {
        const content = listData?.content || [];
        if (!trimmedKeyword) {
            return content;
        }

        const keywordLower = trimmedKeyword.toLowerCase();

        if (searchFieldKey) {
            return content.filter((item) =>
                (item[searchFieldKey] || '').toLowerCase().includes(keywordLower)
            );
        }

        return content.filter(
            (item) =>
                (item.reqNm || '').toLowerCase().includes(keywordLower) ||
                (item.uptBefOrgNm || '').toLowerCase().includes(keywordLower)
        );
    }, [listData?.content, trimmedKeyword, searchFieldKey]);

    const totalCountFromServer = listData?.totalElements || 0;
    const displayTotalCount =
        trimmedKeyword && filteredContent.length !== totalCountFromServer
            ? filteredContent.length
            : totalCountFromServer;
    const totalPagesFromServer = listData?.totalPages || 0;
    const displayTotalPages =
        trimmedKeyword && filteredContent.length !== totalCountFromServer
            ? Math.max(1, Math.ceil(filteredContent.length / pageSize))
            : totalPagesFromServer;

    return (
        <>
            <Title>전문가 소속기관 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={filteredContent} 
                totalCount={displayTotalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={20}
                totalCount={displayTotalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                onApprove={onApprove}
                onUnApprove={onUnApprove}
            />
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
        </>
    );
};

export default ExpertOrg;
