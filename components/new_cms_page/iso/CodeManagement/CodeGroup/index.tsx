'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useGetGroupCodeList, updateGroupCode, deleteGroupCode } from '../api';

export interface SearchType {
    sortCount: string;
    sortKeyword: string;
    sortType: string;
    searchOption: string;
    searchKeyword: string;
}

const CodeManagementCodeGroup = () => {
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

    // API 호출
    const { data, isLoading } = useGetGroupCodeList({
        groupCode: searchState.searchKeyword || undefined,
        page: currentPage - 1, // 0-based index
        size: pageSize,
    });

    // 일괄 수정 Mutation
    const bulkUpdateMutation = useMutation({
        mutationFn: updateGroupCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '변경이 완료되었습니다.');
            setSelectedRows([]); // 선택 해제
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            queryClient.removeQueries({ queryKey: ['codeList'] }); // 코드 상세 목록도 갱신
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '변경 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    // 일괄 삭제 Mutation
    const bulkDeleteMutation = useMutation({
        mutationFn: deleteGroupCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '삭제가 완료되었습니다.');
            setSelectedRows([]); // 선택 해제
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            queryClient.removeQueries({ queryKey: ['codeList'] }); // 코드 상세 목록도 갱신
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '삭제 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const handleBulkUpdateUseYn = (useYn: 'Y' | 'N') => {
        if (selectedRows.length === 0) return;

        const categoryCodes = selectedRows.join(','); // "GRP001,GRP002" 형태
        bulkUpdateMutation.mutate({
            categoryCodes,
            useYn,
        });
    };

    const handleBulkDelete = () => {
        if (selectedRows.length === 0) return;

        const categoryCodes = selectedRows.join(','); // "GRP001,GRP002" 형태
        bulkDeleteMutation.mutate({
            categoryCodes,
        });
    };

    const onSubmit = () => {
        // 검색 시 첫 페이지로 이동
        router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}?page=${pageNumber}`);
    };

    const groupCodeList = data?.result?.codeList?.content || [];
    const totalCount = data?.result?.codeList?.totalElements || 0;

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                groupCodeList={groupCodeList}
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={groupCodeList.length} 
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows}
                onBulkUpdateUseYn={handleBulkUpdateUseYn}
            />
        </>
    );
};

export default CodeManagementCodeGroup;
