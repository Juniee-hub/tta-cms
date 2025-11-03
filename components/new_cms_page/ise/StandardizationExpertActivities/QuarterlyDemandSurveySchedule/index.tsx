'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetDemandSurveyScheduleMngList, useDeleteDemandSurveyScheduleMngList } from '../hooks/useAdditionalActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

export interface SearchType {
    searchValue: string;
}

const QuarterlyDemandSurveySchedule = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const { toast } = useToast();

    // 분기별 수요조사 일정 목록 조회
    const { data: listData, isLoading } = useGetDemandSurveyScheduleMngList({
        dmdReshNm: searchState.searchValue || undefined,
        sort: 'DMD_RESH_NM_DESC',
        page: currentPage - 1,
        size: 20,
    });

    // 삭제 Mutation
    const deleteMutation = useDeleteDemandSurveyScheduleMngList();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // 검색어 변경 시 1페이지로 이동
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE}?page=1`);
    };

    // 삭제 처리
    const onDelete = async () => {
        if (selectedRows.length === 0) {
            alert('선택된 항목이 없습니다.');
            return;
        }

        const isConfirmed = window.confirm('선택한 항목을 삭제하시겠습니까?');
        if (!isConfirmed) return;

        try {
            console.log('🗑️ 삭제 시작 - selectedRows:', selectedRows);
            
            let hasError = false;
            let errorMessage = '';

            // 선택된 항목들을 각각 삭제 (API는 단일 항목 삭제만 지원)
            for (const dmdReshSsnSeq of selectedRows) {
                console.log('🗑️ 삭제 중:', dmdReshSsnSeq);
                const result = await deleteMutation.mutateAsync({ dmdReshSsnSeq });
                console.log('✅ 삭제 응답:', result);

                // resultMsg 확인하여 실패 여부 판단
                if (result.resultMsg && result.resultMsg.includes('실패')) {
                    hasError = true;
                    errorMessage = result.resultMsg;
                    console.error('❌ 삭제 실패:', result.resultMsg);
                }
            }

            console.log('✅ 모든 삭제 완료 - 페이지 새로고침');

            // 삭제 후 현재 페이지 새로고침
            router.refresh();

            // 결과에 따라 다른 메시지 표시
            if (hasError) {
                toast({
                    title: '오류',
                    description: errorMessage || '삭제에 실패했습니다.',
                    variant: 'destructive',
                });
            } else {
                toast({
                    title: '성공',
                    description: '선택한 항목이 삭제되었습니다.',
                    variant: 'default',
                });
            }

            setSelectedRows([]);
        } catch (error) {
            console.error('삭제 실패:', error);
            toast({
                title: '오류',
                description: '삭제에 실패했습니다.',
                variant: 'destructive',
            });
        }
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>분기별 수요조사 일정 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={listData?.content || []} 
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={20} 
                totalCount={totalPages} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows}
                onDelete={onDelete}
            />
        </>
    );
};

export default QuarterlyDemandSurveySchedule;
