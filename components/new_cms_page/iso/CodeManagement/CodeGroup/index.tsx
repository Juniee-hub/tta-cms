'use client';

import { useEffect, useMemo, useState } from 'react';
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

const CodeManagementCodeGroup = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const searchParams = useSearchParams();

    /* ------------------------- URL 파라미터 → 상태 ------------------------- */

    const sortCountParam = useMemo(() => {
        const value = searchParams?.get('sortCount') || DEFAULT_SEARCH_STATE.sortCount;
        return CODE_MANAGEMENT.SORT_COUNT.includes(value) ? value : DEFAULT_SEARCH_STATE.sortCount;
    }, [searchParams]);

    const sortKeywordParam = useMemo(() => {
        const value = searchParams?.get('sortKeyword') || DEFAULT_SEARCH_STATE.sortKeyword;
        return CODE_MANAGEMENT.SORT_KEYWORD.includes(value) ? value : DEFAULT_SEARCH_STATE.sortKeyword;
    }, [searchParams]);

    const sortTypeParam = useMemo(() => {
        const value = searchParams?.get('sortType') || DEFAULT_SEARCH_STATE.sortType;
        return CODE_MANAGEMENT.SORT_TYPE.includes(value) ? value : DEFAULT_SEARCH_STATE.sortType;
    }, [searchParams]);

    const searchOptionParam = useMemo(() => {
        const value = searchParams?.get('searchOption') || DEFAULT_SEARCH_STATE.searchOption;
        return CODE_MANAGEMENT.CODE_GROUP_SEARCH_OPTION.includes(value) ? value : DEFAULT_SEARCH_STATE.searchOption;
    }, [searchParams]);

    const searchKeywordParam = useMemo(
        () => searchParams?.get('searchKeyword') || '',
        [searchParams],
    );

    const currentPage = useMemo(() => {
        const pageParam = Number(searchParams?.get('page'));
        return Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
    }, [searchParams]);

    /* ----------------------------- 검색 상태 (UI) ----------------------------- */

    const [searchState, setSearchState] = useState<SearchType>({
        sortCount: sortCountParam,
        sortKeyword: sortKeywordParam,
        sortType: sortTypeParam,
        searchOption: searchOptionParam,
        searchKeyword: searchKeywordParam,
    });

    useEffect(() => {
        setSearchState({
            sortCount: sortCountParam,
            sortKeyword: sortKeywordParam,
            sortType: sortTypeParam,
            searchOption: searchOptionParam,
            searchKeyword: searchKeywordParam,
        });
    }, [sortCountParam, sortKeywordParam, sortTypeParam, searchOptionParam, searchKeywordParam]);

    /* ----------------------------- 선택 행 상태 ----------------------------- */

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) =>
            prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id],
        );
    };

    /* ----------------------------- 검색 변경 핸들러 ----------------------------- */

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => {
            if (prev[key] === value) return prev;
            return {
                ...prev,
                [key]: value,
            };
        });

        // searchKeyword가 아닌 경우 즉시 URL 업데이트 (정렬 등)
        if (key !== 'searchKeyword') {
            const nextParams = new URLSearchParams(searchParams?.toString());
            nextParams.set('page', '1');
            nextParams.set(key, value);
            router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}?${nextParams.toString()}`);
        }
    };

    /* ----------------------------- 페이징 / 검색 파라미터 ----------------------------- */

    const pageSize = useMemo(() => {
        return parseInt(sortCountParam.replace('개', ''), 10) || 10;
    }, [sortCountParam]);

    const sortDirection = useMemo<'ASC' | 'DESC'>(() => {
        return sortTypeParam === '내림차순' ? 'DESC' : 'ASC';
    }, [sortTypeParam]);

    const trimmedSearchKeyword = useMemo(
        () => searchKeywordParam.trim(),
        [searchKeywordParam],
    );

    // 정렬 필드명 매핑 (코드 상세와 동일한 방식)
    const sortField = useMemo(() => {
        if (sortKeywordParam === '등록일시') {
            return 'regDate';
        } else if (sortKeywordParam === '코드그룹명') {
            return 'groupName';
        } else if (sortKeywordParam === '그룹코드') {
            return 'groupCode';
        }
        return 'regDate'; // 기본값: 등록일시
    }, [sortKeywordParam]);

    // 검색 파라미터 생성
    const getGroupCodeSearchParams = useMemo(() => {
        const params: {
            groupCode?: string;
            categoryName?: string;
        } = {};

        // 검색어 없으면 전체 조회
        if (!trimmedSearchKeyword) {
            return params;
        }

        // 🔍 검색 옵션별 매핑
        if (searchOptionParam === '전체') {
            // 전체일 때: 코드/명 둘 다 넘김 (BE에서 필요한 것만 쓸 것)
            params.groupCode = trimmedSearchKeyword;
            params.categoryName = trimmedSearchKeyword;
        } else if (searchOptionParam === '코드그룹명') {
            params.categoryName = trimmedSearchKeyword;
        } else if (searchOptionParam === '그룹코드') {
            params.groupCode = trimmedSearchKeyword;
        }

        return params;
    }, [trimmedSearchKeyword, searchOptionParam]);

    const { data, isLoading } = useGetGroupCodeList({
        ...getGroupCodeSearchParams,
        sortDirection, // DESC / ASC
        page: currentPage - 1,
        size: pageSize,
        sort: sortField, // "regDate" | "groupName" | "groupCode"
    });

    /* ----------------------------- 일괄 수정/삭제 Mutation ----------------------------- */

    const bulkUpdateMutation = useMutation({
        mutationFn: updateGroupCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '변경이 완료되었습니다.');
            setSelectedRows([]);
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            queryClient.removeQueries({ queryKey: ['codeList'] });
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage =
                error.response?.data?.result?.resultMsg ||
                error.message ||
                '변경 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const bulkDeleteMutation = useMutation({
        mutationFn: deleteGroupCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '삭제가 완료되었습니다.');
            setSelectedRows([]);
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            queryClient.removeQueries({ queryKey: ['codeList'] });
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage =
                error.response?.data?.result?.resultMsg ||
                error.message ||
                '삭제 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const handleBulkUpdateUseYn = (useYn: 'Y' | 'N') => {
        if (selectedRows.length === 0) return;

        const categoryCodes = selectedRows.join(','); // "GRP001,GRP002"
        bulkUpdateMutation.mutate({
            categoryCodes,
            useYn,
        });
    };

    const handleBulkDelete = () => {
        if (selectedRows.length === 0) return;

        const categoryCodes = selectedRows.join(',');
        bulkDeleteMutation.mutate({
            categoryCodes,
        });
    };

    /* ----------------------------- 검색 / 페이지 이동 ----------------------------- */

    const onSubmit = () => {
        const trimmedKeyword = searchState.searchKeyword.trim();
        const nextParams = new URLSearchParams();

        // 검색 시 페이지는 1로 초기화
        nextParams.set('page', '1');

        // 검색조건
        nextParams.set('searchOption', searchState.searchOption);

        // 정렬 값 유지
        nextParams.set('sortCount', sortCountParam);
        nextParams.set('sortKeyword', sortKeywordParam);
        nextParams.set('sortType', sortTypeParam);

        if (trimmedKeyword) {
            nextParams.set('searchKeyword', trimmedKeyword);
        } else {
            nextParams.delete('searchKeyword');
        }

        router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}?${nextParams.toString()}`);
    };

    const onPageChange = (pageNumber: number) => {
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', pageNumber.toString());
        router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}?${nextParams.toString()}`);
    };

    /* ----------------------------- 렌더링 ----------------------------- */

    const groupCodeList = data?.result?.codeList?.content || [];
    const totalCount = data?.result?.codeList?.totalElements || 0;

    return (
        <>
            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                onSubmit={onSubmit}
            />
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
