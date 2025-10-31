'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useGetCodeList, useGetGroupCodeList, updateCode } from '../api';

export interface SearchType {
    sortCount: string;
    sortKeyword: string;
    sortType: string;
    searchOption: string;
    searchKeyword: string;
}

const CodeManagementCodeDetail = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [searchState, setSearchState] = useState<SearchType>({
        sortCount: '10개',
        sortKeyword: '등록일시',
        sortType: '내림차순',
        searchOption: '전체',
        searchKeyword: '',
    });

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const currentPage = Number(searchParams?.get('page')) || 1;

    // 페이지 크기 계산
    const pageSize = parseInt(searchState.sortCount.replace('개', '')) || 10;

    // 정렬 방향 계산
    const sortDirection = searchState.sortType === '내림차순' ? 'DESC' : 'ASC';

    // 코드 목록 API 호출
    const { data, isLoading, error } = useGetCodeList({
        categoryCode: searchState.searchOption !== '전체' ? searchState.searchOption : undefined,
        categoryName: searchState.searchKeyword || undefined,
        sortDirection,
        page: currentPage - 1, // 0-based index
        size: pageSize,
        sort: 'regDate', // 등록일시 기준 정렬
    });

    // 그룹 코드 목록 API 호출 (categoryCode -> groupName 매핑용)
    const { data: groupCodeData } = useGetGroupCodeList({
        page: 0,
        size: 1000, // 모든 그룹 코드 가져오기
    });

    // categoryCode -> groupName 매핑 객체 생성
    const groupCodeMap = useMemo(() => {
        const map: Record<string, string> = {};
        if (groupCodeData?.result?.codeList?.content) {
            groupCodeData.result.codeList.content.forEach((group) => {
                map[group.groupCode] = group.groupName;
            });
        }
        return map;
    }, [groupCodeData]);

    const onSubmit = () => {
        // 검색 시 첫 페이지로 이동
        router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}?page=${pageNumber}`);
    };

    // 일괄 사용여부 변경 Mutation
    const bulkUpdateMutation = useMutation({
        mutationFn: updateCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '사용여부가 변경되었습니다.');
            
            // 선택 해제
            setSelectedRows([]);
            
            // 캐시 제거 및 리프레시
            queryClient.removeQueries({ queryKey: ['codeList'] });
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '사용여부 변경 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const handleBulkUpdateUseYn = (useYn: 'Y' | 'N') => {
        // selectedRows에는 no들이 들어있음
        const noList = selectedRows.join(','); // "491,490,489"
        
        bulkUpdateMutation.mutate({
            noList,
            useYn,
        });
    };

    const codeList = data?.result?.codeList?.content || [];
    const totalCount = data?.result?.codeList?.totalElements || 0;
    const totalPages = data?.result?.codeList?.totalPages || 0;

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                codeList={codeList}
                groupCodeMap={groupCodeMap}
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={codeList.length} 
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows}
                onBulkUpdateUseYn={handleBulkUpdateUseYn}
            />
        </>
    );
};

export default CodeManagementCodeDetail;
