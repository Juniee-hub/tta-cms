'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetResultList, useUpdateResultList } from '../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import type { UpdateResultListParams } from '../api/mentoringResult';

export interface SearchType {
    searchValue: string;
    searchType: 'NM' | 'MTRG_ACT_BDWN' | 'ALL';
    orderColumn: 'NM' | 'MTRG_ACT_BDWN' | 'REG_DD';
    orderDirection: 'ASC' | 'DESC';
    size: number;
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    searchType: 'ALL',
    orderColumn: 'NM',
    orderDirection: 'DESC',
    size: 10,
};

const SEARCH_FIELD_MAP: Record<Exclude<SearchType['searchType'], 'ALL'>, 'nm' | 'mtrgActBdwn'> = {
    NM: 'nm',
    MTRG_ACT_BDWN: 'mtrgActBdwn',
};

const MentoringResult = () => {
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [submittedFilters, setSubmittedFilters] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const urlPage = Number(searchParams?.get('page')) || 0; // 0이면 URL 파라미터 없음
    const [internalPage, setInternalPage] = useState<number>(1);
    const [isSearchMode, setIsSearchMode] = useState<boolean>(false); // 검색 모드 여부
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    // URL의 page 파라미터가 변경되면 검색 모드 해제 (페이지네이션 클릭 시)
    useEffect(() => {
        if (urlPage > 0) {
            setIsSearchMode(false);
        }
    }, [urlPage]);

    // 검색 모드이면 내부 페이지 사용, 아니면 URL 페이지 사용
    const currentPage = isSearchMode ? internalPage : (urlPage || 1);

    // API 쿼리 파라미터 구성
    const queryParams = useMemo(() => {
        const trimmedValue = submittedFilters.searchValue.trim();
        const fieldKey =
            submittedFilters.searchType === 'ALL' ? undefined : SEARCH_FIELD_MAP[submittedFilters.searchType];

        const baseParams: GetResultListParams = {
            orderColumn: submittedFilters.orderColumn,
            orderDirection: submittedFilters.orderDirection,
            page: currentPage - 1, // Zero-based page index
            size: submittedFilters.size,
        };

        // ✅ 검색어가 있을 때만 필터 적용
        if (trimmedValue && fieldKey) {
            baseParams[fieldKey] = trimmedValue;
        }

        console.log('📋 [MentoringResult] API 쿼리 파라미터:', baseParams);

        return baseParams;
    }, [
        currentPage,
        submittedFilters.orderColumn,
        submittedFilters.orderDirection,
        submittedFilters.size,
        submittedFilters.searchValue,
        submittedFilters.searchType,
    ]);

    // 결과 목록 조회
    const { data: resultData, isLoading, refetch } = useGetResultList(queryParams);

    // ✅ 기존 데이터 로깅
    useEffect(() => {
        if (resultData?.content && resultData.content.length > 0) {
            console.log('📊 [MentoringResult] ========== 기존 데이터 ==========');
            console.log('📊 [MentoringResult] 전체 데이터:', resultData);
            console.log('📊 [MentoringResult] 총 개수:', resultData.totalElements);
            console.log('📊 [MentoringResult] 총 페이지:', resultData.totalPages);

            const dataList = resultData.content.map(item => ({
                mtrgResultSeq: item.mtrgResultSeq,
                nm: item.nm,
                stu: item.stu,
                mtrgActBdwn: item.mtrgActBdwn,
                regDd: item.regDd,
            }));
            console.log('📋 [MentoringResult] 데이터 목록:', dataList);
            console.table(dataList);
            console.log('📊 [MentoringResult] =================================');
        } else {
            console.warn('⚠️ [MentoringResult] content가 비어있습니다.');
        }
    }, [resultData]);

    // 결과 목록 수정 mutation
    const updateResultMutation = useUpdateResultList();

    // 반려사유 입력 mutation
    const insertRejectReasonMutation = useInsertRejectReason();

    const pageSize = submittedFilters.size;

    const handleSearchChange = (key: keyof SearchType, value: string | number) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        setIsSearchMode(false); // 페이지네이션 클릭 시 검색 모드 해제
        router.push(`${ISE.MENTORING.RESULT}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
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

    const isSuccessResponse = (message?: string) => {
        if (!message) return true;
        return message.includes('성공') || message.includes('완료') || message.includes('성공적으로');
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
            // 기존 데이터에서 선택된 항목 찾기
            const selectedItems = resultData?.content?.filter(item =>
                selectedRows.includes(String(item.mtrgResultSeq))
            ) || [];

            console.log('🟢 [승인] ========== 수정 전 데이터 ==========');
            console.log('🟢 [승인] 선택된 항목 ID:', selectedRows);
            console.log('🟢 [승인] 기존 데이터:', selectedItems);
            console.table(selectedItems.map(item => ({
                mtrgResultSeq: item.mtrgResultSeq,
                nm: item.nm,
                stu: item.stu,
                mtrgActBdwn: item.mtrgActBdwn,
            })));

            const updateList = selectedRows.map(id => ({
                mtrgResultSeq: Number(id),
                stu: '02' as const, // 승인
                apprDd: getCurrentTimestamp(),
            }));

            console.log('🟢 [승인] ========== 수정 요청 데이터 ==========');
            console.log('🟢 [승인] 요청 데이터:', { updateResultList: updateList });
            console.table(updateList);
            console.log('🟢 [승인] ======================================');

            const result = await updateResultMutation.mutateAsync({
                updateResultList: updateList
            });

            console.log('🟢 [승인] ========== API 응답 ==========');
            console.log('🟢 [승인] 응답:', result);
            console.log('🟢 [승인] =============================');

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result?.resultMsg?.includes('성공') || result?.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result?.resultMsg || '승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
                // 화면 업데이트를 위해 refetch
                console.log('🟢 [승인] ========== refetch 시작 ==========');
                const refetchResult = await refetch();
                console.log('🟢 [승인] refetch 결과:', refetchResult);
                console.log('🟢 [승인] 업데이트된 데이터:', refetchResult.data);

                // 업데이트된 데이터의 content 상세 확인
                if (refetchResult.data?.content) {
                    console.log('🟢 [승인] ========== 업데이트된 content 상세 ==========');
                    const updatedContent = refetchResult.data.content.map(item => ({
                        mtrgResultSeq: item.mtrgResultSeq,
                        nm: item.nm,
                        stu: item.stu,
                        stu_타입: typeof item.stu,
                        mtrgActBdwn: item.mtrgActBdwn,
                    }));
                    console.log('🟢 [승인] 업데이트된 content:', updatedContent);
                    console.table(updatedContent);

                    // 선택했던 항목의 상태 확인
                    const updatedItem = refetchResult.data.content.find(item =>
                        selectedRows.includes(String(item.mtrgResultSeq))
                    );
                    if (updatedItem) {
                        console.log('🟢 [승인] 선택한 항목의 업데이트된 상태:', {
                            mtrgResultSeq: updatedItem.mtrgResultSeq,
                            nm: updatedItem.nm,
                            stu: updatedItem.stu,
                            stu_타입: typeof updatedItem.stu,
                            stu_값_비교: updatedItem.stu === '02' ? '일치' : '불일치',
                        });
                    }
                    console.log('🟢 [승인] ===========================================');
                }
                console.log('🟢 [승인] ====================================');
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
            // 기존 데이터에서 선택된 항목 찾기
            const selectedItems = resultData?.content?.filter(item =>
                selectedRows.includes(String(item.mtrgResultSeq))
            ) || [];

            console.log('🟡 [미승인] ========== 수정 전 데이터 ==========');
            console.log('🟡 [미승인] 선택된 항목 ID:', selectedRows);
            console.log('🟡 [미승인] 기존 데이터:', selectedItems);
            console.table(selectedItems.map(item => ({
                mtrgResultSeq: item.mtrgResultSeq,
                nm: item.nm,
                stu: item.stu,
                mtrgActBdwn: item.mtrgActBdwn,
            })));

            const updateList = selectedRows.map(id => ({
                mtrgResultSeq: Number(id),
                stu: '01' as const, // 미승인
                apprDd: null,
            }));

            console.log('🟡 [미승인] ========== 수정 요청 데이터 ==========');
            console.log('🟡 [미승인] 요청 데이터:', { updateResultList: updateList });
            console.table(updateList);
            console.log('🟡 [미승인] ======================================');

            const result = await updateResultMutation.mutateAsync({
                updateResultList: updateList
            });

            console.log('🟡 [미승인] ========== API 응답 ==========');
            console.log('🟡 [미승인] 응답:', result);
            console.log('🟡 [미승인] =============================');

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result?.resultMsg?.includes('성공') || result?.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result?.resultMsg || '미승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
                // 화면 업데이트를 위해 refetch
                console.log('🟡 [미승인] ========== refetch 시작 ==========');
                const refetchResult = await refetch();
                console.log('🟡 [미승인] refetch 결과:', refetchResult);
                console.log('🟡 [미승인] 업데이트된 데이터:', refetchResult.data);

                // 업데이트된 데이터의 content 상세 확인
                if (refetchResult.data?.content) {
                    console.log('🟡 [미승인] ========== 업데이트된 content 상세 ==========');
                    const updatedContent = refetchResult.data.content.map(item => ({
                        mtrgResultSeq: item.mtrgResultSeq,
                        nm: item.nm,
                        stu: item.stu,
                        stu_타입: typeof item.stu,
                        mtrgActBdwn: item.mtrgActBdwn,
                    }));
                    console.log('🟡 [미승인] 업데이트된 content:', updatedContent);
                    console.table(updatedContent);

                    // 선택했던 항목의 상태 확인
                    const updatedItem = refetchResult.data.content.find(item =>
                        selectedRows.includes(String(item.mtrgResultSeq))
                    );
                    if (updatedItem) {
                        console.log('🟡 [미승인] 선택한 항목의 업데이트된 상태:', {
                            mtrgResultSeq: updatedItem.mtrgResultSeq,
                            nm: updatedItem.nm,
                            stu: updatedItem.stu,
                            stu_타입: typeof updatedItem.stu,
                            stu_값_비교: updatedItem.stu === '01' ? '일치' : '불일치',
                        });
                    }
                    console.log('🟡 [미승인] ===========================================');
                }
                console.log('🟡 [미승인] ====================================');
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
            // 기존 데이터에서 선택된 항목 찾기
            const selectedItem = resultData?.content?.find(item =>
                String(item.mtrgResultSeq) === selectedRows[0]
            );

            console.log('🔴 [반려] ========== 수정 전 데이터 ==========');
            console.log('🔴 [반려] 선택된 항목 ID:', selectedRows[0]);
            console.log('🔴 [반려] 기존 데이터:', selectedItem);
            if (selectedItem) {
                console.table([{
                    mtrgResultSeq: selectedItem.mtrgResultSeq,
                    nm: selectedItem.nm,
                    stu: selectedItem.stu,
                    mtrgActBdwn: selectedItem.mtrgActBdwn,
                }]);
            }
            console.log('🔴 [반려] 반려 사유:', rejectReason);

            // 1. 반려 사유 저장
            const rejectReasonParams = {
                targetTable: 'ISE_TB_MTRG_RESULT',
                targetKey: selectedRows[0],
                rejectReason: rejectReason,
                menuId: 'MENTORING_RESULT',
                stuBefore: '01', // 미승인
                stuAfter: '03', // 반려
            };
            console.log('🔴 [반려] ========== 반려 사유 저장 요청 ==========');
            console.log('🔴 [반려] 반려 사유 요청 데이터:', rejectReasonParams);

            await insertRejectReasonMutation.mutateAsync(rejectReasonParams);

            // 2. 상태 업데이트
            const updateList = [{
                mtrgResultSeq: Number(selectedRows[0]),
                stu: '03' as const, // 반려
                apprDd: null,
            }];

            console.log('🔴 [반려] ========== 상태 업데이트 요청 ==========');
            console.log('🔴 [반려] 요청 데이터:', { updateResultList: updateList });
            console.table(updateList);
            console.log('🔴 [반려] ======================================');

            const result = await updateResultMutation.mutateAsync({
                updateResultList: updateList
            });

            console.log('🔴 [반려] ========== API 응답 ==========');
            console.log('🔴 [반려] 응답:', result);
            console.log('🔴 [반려] =============================');

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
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
                // 화면 업데이트를 위해 refetch
                console.log('🔴 [반려] ========== refetch 시작 ==========');
                const refetchResult = await refetch();
                console.log('🔴 [반려] refetch 결과:', refetchResult);
                console.log('🔴 [반려] 업데이트된 데이터:', refetchResult.data);
                console.log('🔴 [반려] ====================================');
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
        setSubmittedFilters({ ...searchState });
        setSelectedRows([]);
        setInternalPage(1); // 검색 시 페이지를 1로 리셋
        setIsSearchMode(true); // 검색 모드 활성화
        // router.push 제거 - 검색만 실행되도록 함
    };

    // 페이지 변경 시 선택 해제
    useEffect(() => {
        setSelectedRows([]);
    }, [currentPage]);

    // ✅ 클라이언트 사이드 필터링 제거 - 서버 데이터를 그대로 사용
    const displayContent = resultData?.content || [];
    const totalCountFromServer = resultData?.totalElements || 0;
    const totalPagesFromServer = resultData?.totalPages || 0;

    return (
        <>
            <Title>결과 관리</Title>
            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                onSubmit={onSubmit}
            />
            <TableSection
                data={displayContent}
                totalCount={totalCountFromServer}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={submittedFilters.size}
                totalCount={totalPagesFromServer}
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

export default MentoringResult;