'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useGetGroupCodeList, updateGroupCode, deleteGroupCode } from '../api';
import { CODE_MANAGEMENT } from '@/lib/data/iso/dropdown';

export interface SearchType {
    sortCount: string;
    sortKeyword: string;
    sortType: string;
    searchOption: string;
    searchKeyword: string;
}

const DEFAULT_SEARCH_STATE: SearchType = {
    sortCount: '10개',
    sortKeyword: '등록일시',
    sortType: '내림차순',
    searchOption: '전체',
    searchKeyword: '',
};

const isEqualSearchState = (a: SearchType, b: SearchType) => {
    return (
        a.sortCount === b.sortCount &&
        a.sortKeyword === b.sortKeyword &&
        a.sortType === b.sortType &&
        a.searchOption === b.searchOption &&
        a.searchKeyword === b.searchKeyword
    );
};

const buildParamsFromState = (state: SearchType, pageNumber: number) => {
    const params = new URLSearchParams();
    params.set('page', pageNumber.toString());

    if (state.sortCount && state.sortCount !== DEFAULT_SEARCH_STATE.sortCount) {
        params.set('sortCount', state.sortCount);
    }

    if (state.sortKeyword && state.sortKeyword !== DEFAULT_SEARCH_STATE.sortKeyword) {
        params.set('sortKeyword', state.sortKeyword);
    }

    if (state.sortType && state.sortType !== DEFAULT_SEARCH_STATE.sortType) {
        params.set('sortType', state.sortType);
    }

    if (state.searchOption && state.searchOption !== DEFAULT_SEARCH_STATE.searchOption) {
        params.set('searchOption', state.searchOption);
    }

    const trimmedKeyword = state.searchKeyword.trim();
    if (trimmedKeyword) {
        params.set('searchKeyword', trimmedKeyword);
    }

    return params;
};

const CodeManagementCodeGroup = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [searchState, setSearchState] = useState<SearchType>(DEFAULT_SEARCH_STATE);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const currentPage = Number(searchParams?.get('page')) || 1;

    const searchParamsSortCount = searchParams?.get('sortCount') || '';
    const searchParamsSortKeyword = searchParams?.get('sortKeyword') || '';
    const searchParamsSortType = searchParams?.get('sortType') || '';
    const searchParamsSearchOption = searchParams?.get('searchOption') || '';
    const searchParamsSearchKeyword = searchParams?.get('searchKeyword') || '';

    const validatedSortCount = CODE_MANAGEMENT.SORT_COUNT.includes(searchParamsSortCount) ? searchParamsSortCount : DEFAULT_SEARCH_STATE.sortCount;
    const validatedSortKeyword = CODE_MANAGEMENT.SORT_KEYWORD.includes(searchParamsSortKeyword) ? searchParamsSortKeyword : DEFAULT_SEARCH_STATE.sortKeyword;
    const validatedSortType = CODE_MANAGEMENT.SORT_TYPE.includes(searchParamsSortType) ? searchParamsSortType : DEFAULT_SEARCH_STATE.sortType;
    const validatedSearchOption = CODE_MANAGEMENT.SEARCH_OPTION.includes(searchParamsSearchOption) ? searchParamsSearchOption : DEFAULT_SEARCH_STATE.searchOption;

    useEffect(() => {
        const nextState: SearchType = {
            sortCount: validatedSortCount,
            sortKeyword: validatedSortKeyword,
            sortType: validatedSortType,
            searchOption: validatedSearchOption,
            searchKeyword: searchParamsSearchKeyword,
        };

        setSearchState((prev) => (isEqualSearchState(prev, nextState) ? prev : nextState));
    }, [validatedSortCount, validatedSortKeyword, validatedSortType, validatedSearchOption, searchParamsSearchKeyword]);

    const navigateWithSearchState = (state: SearchType, pageNumber: number) => {
        const params = buildParamsFromState(state, pageNumber);
        const queryString = params.toString();
        const target = queryString ? `${ISO.CODE_MANAGEMENT.CODE_GROUP}?${queryString}` : ISO.CODE_MANAGEMENT.CODE_GROUP;
        router.push(target);
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        const nextState = {
            ...searchState,
            [key]: value,
        };

        setSearchState(nextState);

        if (key === 'searchKeyword') {
            return;
        }

        setSelectedRows([]);
        navigateWithSearchState(nextState, 1);
    };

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
        const trimmedKeyword = searchState.searchKeyword.trim();
        const nextState = {
            ...searchState,
            searchKeyword: trimmedKeyword,
        };
        setSearchState(nextState);
        setSelectedRows([]);
        navigateWithSearchState(nextState, 1);
    };

    const onPageChange = (pageNumber: number) => {
        setSelectedRows([]);
        navigateWithSearchState(searchState, pageNumber);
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
