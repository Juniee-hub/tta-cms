'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetApplyList, useUpdateApplyList } from '../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

export interface SearchType {
    searchCond?: string;            // 검색 조건 (NM, DET_AREA, ACTAREA, NULL)
    searchText?: string;            // 검색어
    searchGrp?: string;             // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류)
    searchCd?: string;              // 코드값 필터
    orderColumn?: string;           // 정렬 컬럼 (NM, REG_DD)
    orderDirection?: 'ASC' | 'DESC'; // 정렬 방향
    searchStndOrg?: string;         // 표준화 기구 검색
    size?: number;                  // 페이지 크기
}

const MentoringApply = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    // URL 파라미터에서 검색 상태 가져오기
    const searchTextParam = useMemo(() => searchParams?.get('searchText') || '', [searchParams]);
    const searchCondParam = useMemo(() => searchParams?.get('searchCond') || '', [searchParams]);
    const searchGrpParam = useMemo(() => searchParams?.get('searchGrp') || '', [searchParams]);
    const searchCdParam = useMemo(() => searchParams?.get('searchCd') || '', [searchParams]);
    const searchStndOrgParam = useMemo(() => searchParams?.get('searchStndOrg') || '', [searchParams]);
    const orderColumnParam = useMemo(() => searchParams?.get('orderColumn') || 'REG_DD', [searchParams]);
    const orderDirectionParam = useMemo(() => (searchParams?.get('orderDirection') as 'ASC' | 'DESC') || 'DESC', [searchParams]);
    const sizeParam = useMemo(() => {
        const size = searchParams?.get('size');
        return size ? parseInt(size, 10) : 10;
    }, [searchParams]);

    // 실제 검색에 사용되는 상태 (API 호출에 사용)
    const [searchState, setSearchState] = useState<SearchType>({
        searchCond: searchCondParam,
        searchText: searchTextParam,
        searchGrp: searchGrpParam,
        searchCd: searchCdParam,
        orderColumn: orderColumnParam,
        orderDirection: orderDirectionParam,
        searchStndOrg: searchStndOrgParam,
        size: sizeParam,
    });

    // URL 파라미터 변경 시 상태 동기화
    useEffect(() => {
        setSearchState({
            searchCond: searchCondParam,
            searchText: searchTextParam,
            searchGrp: searchGrpParam,
            searchCd: searchCdParam,
            orderColumn: orderColumnParam,
            orderDirection: orderDirectionParam,
            searchStndOrg: searchStndOrgParam,
            size: sizeParam,
        });
    }, [searchCondParam, searchTextParam, searchGrpParam, searchCdParam, searchStndOrgParam, orderColumnParam, orderDirectionParam, sizeParam]);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const { toast } = useToast();
    const queryClient = useQueryClient();

    // API 호출 파라미터 메모이제이션 - 빈 문자열이나 undefined 값 제거
    const apiParams = useMemo(() => {
        const params: Partial<SearchType> = {
            orderColumn: searchState.orderColumn || 'REG_DD',
            orderDirection: searchState.orderDirection || 'DESC',
            page: currentPage - 1, // 0-based index
            size: searchState.size || 10,
        };

        // searchText가 있으면 searchCond도 반드시 전달
        if (searchState.searchText !== undefined && searchState.searchText !== '') {
            params.searchText = searchState.searchText;
            // searchCond가 'NULL'이거나 없으면 전체검색이므로 파라미터에서 제외
            if (searchState.searchCond && searchState.searchCond !== '' && searchState.searchCond !== 'NULL') {
                params.searchCond = searchState.searchCond;
            }
            // searchCond가 'NULL'이거나 없으면 파라미터에서 제외하여 전체검색으로 처리
        }

        if (searchState.searchGrp !== undefined && searchState.searchGrp !== '') {
            params.searchGrp = searchState.searchGrp;
        }
        if (searchState.searchCd !== undefined && searchState.searchCd !== '') {
            params.searchCd = searchState.searchCd;
        }
        if (searchState.searchStndOrg !== undefined && searchState.searchStndOrg !== '') {
            params.searchStndOrg = searchState.searchStndOrg;
        }

        return params;
    }, [searchState, currentPage]);

    const { data: applyListData, isLoading, refetch } = useGetApplyList(apiParams);

    const insertRejectReasonMutation = useInsertRejectReason();
    const updateMutation = useUpdateApplyList();

    const handleSearchChange = useCallback((key: keyof SearchType, value: string | number) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));

        // 정렬 옵션(정렬 컬럼, 정렬 방향, 페이지 크기)은 즉시 URL 업데이트
        if (key === 'orderColumn' || key === 'orderDirection' || key === 'size') {
            const nextParams = new URLSearchParams(searchParams?.toString());
            nextParams.set('page', '1');
            nextParams.set(key, String(value));
            router.push(`${ISE.MENTORING.APPLY}?${nextParams.toString()}`);
        }
    }, [router, searchParams]);

    // 검색 실행 시 URL 업데이트
    const onSubmit = useCallback(() => {
        setSelectedRows([]);
        const nextParams = new URLSearchParams();

        // 페이지는 항상 1로 리셋
        nextParams.set('page', '1');

        // 정렬 옵션은 항상 포함
        nextParams.set('orderColumn', searchState.orderColumn || 'REG_DD');
        nextParams.set('orderDirection', searchState.orderDirection || 'DESC');
        nextParams.set('size', String(searchState.size || 10));

        // 검색 필터는 값이 있을 때만 포함
        if (searchState.searchText) {
            nextParams.set('searchText', searchState.searchText);
            // searchCond가 'NULL'이 아니면 포함 (NULL은 전체검색이므로 파라미터에서 제외)
            if (searchState.searchCond && searchState.searchCond !== 'NULL') {
                nextParams.set('searchCond', searchState.searchCond);
            }
        }

        if (searchState.searchGrp) {
            nextParams.set('searchGrp', searchState.searchGrp);
        }
        if (searchState.searchCd) {
            nextParams.set('searchCd', searchState.searchCd);
        }
        if (searchState.searchStndOrg) {
            nextParams.set('searchStndOrg', searchState.searchStndOrg);
        }

        router.push(`${ISE.MENTORING.APPLY}?${nextParams.toString()}`);
    }, [router, searchState]);

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.MENTORING.APPLY}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const isMutationSuccess = (message?: string) => {
        if (!message) {
            return true;
        }

        const normalized = message.replace(/\s+/g, '').toLowerCase();
        const failureKeywords = ['실패', '오류', '에러', 'error', 'fail', '불가', '권한'];
        if (failureKeywords.some((keyword) => normalized.includes(keyword))) {
            return false;
        }

        const successKeywords = ['성공', '완료', '정상', '처리'];
        return successKeywords.some((keyword) => normalized.includes(keyword));
    };

    const handleMutationResult = (resultMsg?: string, fallbackMessage?: string) => {
        const isSuccess = isMutationSuccess(resultMsg);

        toast({
            title: isSuccess ? '성공' : '실패',
            description: resultMsg || fallbackMessage || '요청을 처리했습니다.',
            variant: isSuccess ? 'default' : 'destructive',
        });

        return Boolean(isSuccess);
    };

    const invalidateQueries = () => {
        queryClient.invalidateQueries({ queryKey: ['mentoringApplyList'] });
    };

    const onSaveReject = async () => {
        if (selectedRows.length === 0) {
            toast({
                title: '안내',
                description: '선택된 항목이 없습니다.',
            });
            return;
        }

        if (selectedRows.length !== 1) {
            toast({
                title: '안내',
                description: '반려는 한 건씩만 가능합니다.',
                variant: 'destructive',
            });
            return;
        }

        if (!rejectReason.trim()) {
            toast({
                title: '오류',
                description: '반려 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        const confirmed = window.confirm('반려하시겠습니까?');
        if (!confirmed) {
            return;
        }

        try {
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0],
                rejectReason: rejectReason.trim(),
                menuId: 'MENTORING_APPLY',
                targetTable: 'ISE_TB_MTRG_REQ',
                stuBefore: '01',
                stuAfter: '04',
            });

            const result = await updateMutation.mutateAsync({
                updateApplyList: selectedRows.map((seq) => ({
                    stu: '04',
                    mtrgReqSeq: seq,
                    apprDd: null,
                })),
            });

            if (handleMutationResult(result.resultMsg, '반려 처리가 완료되었습니다.')) {
                setIsModalOpen(false);
                setSelectedRows([]);
                setRejectReason('');
                invalidateQueries();
                await refetch();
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


    const totalCount = applyListData?.totalElements || 0;

    return (
        <>
            <Title>멘토링 신청 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                data={applyListData?.content || []}
                isLoading={isLoading}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                searchState={searchState}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={applyListData?.totalPages || 0}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                refetch={refetch}
            />
            <ReasonInputModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default MentoringApply;
