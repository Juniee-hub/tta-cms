'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useGetCodeList, useGetGroupCodeList, updateCode } from '../api';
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

const CodeManagementCodeDetail = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const searchParams = useSearchParams();

    /* -------------------- URL 파라미터 → 상태 -------------------- */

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
        return CODE_MANAGEMENT.CODE_DETAIL_SEARCH_OPTION.includes(value)
            ? value
            : DEFAULT_SEARCH_STATE.searchOption;
    }, [searchParams]);

    const searchKeywordParam = useMemo(
        () => searchParams?.get('searchKeyword') || '',
        [searchParams],
    );

    const currentPage = useMemo(() => {
        const pageParam = Number(searchParams?.get('page'));
        return Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
    }, [searchParams]);

    /* -------------------- 검색 상태 (UI) -------------------- */

    const [searchState, setSearchState] = useState<SearchType>({
        sortCount: sortCountParam,
        sortKeyword: sortKeywordParam,
        sortType: sortTypeParam,
        searchOption: searchOptionParam,
        searchKeyword: searchKeywordParam,
    });

    // URL 파라미터 변경 시 UI 검색값 동기화
    useEffect(() => {
        setSearchState({
            sortCount: sortCountParam,
            sortKeyword: sortKeywordParam,
            sortType: sortTypeParam,
            searchOption: searchOptionParam,
            searchKeyword: searchKeywordParam,
        });
    }, [sortCountParam, sortKeywordParam, sortTypeParam, searchOptionParam, searchKeywordParam]);

    /* -------------------- 테이블 선택 상태 -------------------- */

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) =>
            prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id],
        );
    };

    /* -------------------- 검색 / 정렬 변경 핸들러 -------------------- */

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => {
            if (prev[key] === value) return prev;
            return { ...prev, [key]: value };
        });

        // 검색어 변경이 아니라면, 바로 URL에 반영 (정렬 등)
        if (key !== 'searchKeyword') {
            const nextParams = new URLSearchParams(searchParams?.toString());
            nextParams.set('page', '1');
            nextParams.set(key, value);
            router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}?${nextParams.toString()}`);
        }
    };

    /* -------------------- 페이징 / 정렬 계산 -------------------- */

    const pageSize = useMemo(() => {
        return parseInt(sortCountParam.replace('개', ''), 10) || 10;
    }, [sortCountParam]);

    const sortDirection = useMemo<'ASC' | 'DESC'>(() => {
        return sortTypeParam === '내림차순' ? 'DESC' : 'ASC';
    }, [sortTypeParam]);

    /* -------------------- 코드그룹 리스트 (categoryCode ↔ groupName 매핑) -------------------- */

    const { data: groupCodeData } = useGetGroupCodeList({
        page: 0,
        size: 1000, // 코드그룹 전체 조회
    });

    const groupCodeMap = useMemo(() => {
        const map: Record<string, string> = {};
        if (groupCodeData?.result?.codeList?.content) {
            groupCodeData.result.codeList.content.forEach((group) => {
                map[group.groupCode] = group.groupName;
            });
        }
        return map;
    }, [groupCodeData]);

    /* -------------------- 검색 파라미터 계산 -------------------- */

    const trimmedSearchKeyword = useMemo(
        () => searchKeywordParam.trim(),
        [searchKeywordParam],
    );

    // 검색옵션이 '코드그룹명'일 때: 그룹명/그룹코드로 categoryCode 찾기
    const categoryCodeForSearch = useMemo(() => {
        if (!trimmedSearchKeyword) return undefined;

        if (searchOptionParam === '코드그룹명') {
            const matchedGroup = groupCodeData?.result?.codeList?.content?.find(
                (group) =>
                    group.groupName === trimmedSearchKeyword ||
                    group.groupCode === trimmedSearchKeyword,
            );
            return matchedGroup?.groupCode;
        }

        // '전체' 또는 '코드상세'일 때는 categoryCode 사용하지 않음
        return undefined;
    }, [searchOptionParam, trimmedSearchKeyword, groupCodeData]);

    // 검색옵션이 '전체' / '코드상세'일 때: dataName으로 검색
    const dataNameForSearch = useMemo(() => {
        if (!trimmedSearchKeyword) return undefined;

        if (searchOptionParam === '전체' || searchOptionParam === '코드상세') {
            return trimmedSearchKeyword;
        }

        // '코드그룹명'일 때는 dataName 사용하지 않음
        return undefined;
    }, [searchOptionParam, trimmedSearchKeyword]);

    /* -------------------- 코드 상세 목록 API 호출 -------------------- */

    const { data, isLoading } = useGetCodeList({
        categoryCode: categoryCodeForSearch,
        dataName: dataNameForSearch, // ✅ 백엔드 dataName 필드로 검색
        sortDirection,
        page: currentPage - 1, // 0-base
        size: pageSize,
        sort: 'regDate', // 등록일시 기준 정렬 (필요하면 sortKeywordParam 매핑)
    });

    /* -------------------- 검색 제출 / 페이지 이동 -------------------- */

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

        router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}?${nextParams.toString()}`);
    };

    const onPageChange = (pageNumber: number) => {
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', pageNumber.toString());
        router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}?${nextParams.toString()}`);
    };

    /* -------------------- 일괄 사용여부 변경 Mutation -------------------- */

    const bulkUpdateMutation = useMutation({
        mutationFn: updateCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '사용여부가 변경되었습니다.');

            setSelectedRows([]);

            queryClient.removeQueries({ queryKey: ['codeList'] });
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage =
                error.response?.data?.result?.resultMsg ||
                error.message ||
                '사용여부 변경 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const handleBulkUpdateUseYn = (useYn: 'Y' | 'N') => {
        if (selectedRows.length === 0) return;

        const noList = selectedRows.join(','); // "491,490,489"
        bulkUpdateMutation.mutate({
            noList,
            useYn,
        });
    };

    /* -------------------- 렌더링 -------------------- */

    const codeList = data?.result?.codeList?.content || [];
    const totalCount = data?.result?.codeList?.totalElements || 0;

    return (
        <>
            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                onSubmit={onSubmit}
            />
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
