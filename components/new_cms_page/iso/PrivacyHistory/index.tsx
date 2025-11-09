'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import Title from '@/components/ui/new-cms/Title';
import { usePrivacyHistoryList } from './hooks/usePrivacyHistory';
import type { PrivacyHistoryListParams, PrivacyHistoryItem } from './api/privacyHistory';

export interface SearchType {
    searchField: string;
    searchKeyword: string;
}

const DEFAULT_SEARCH_FIELD = 'infoSubjectId';
const SEARCH_FIELD_WHITELIST = ['infoSubjectId', 'infoSubjectNm', 'handlerId', 'handlerNm', 'title'] as const;
const SEARCH_FETCH_SIZE = 1000;

const PrivacyHistory = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const searchFieldParam = useMemo(() => {
        const value = searchParams?.get('searchField') ?? DEFAULT_SEARCH_FIELD;
        return SEARCH_FIELD_WHITELIST.includes(value as (typeof SEARCH_FIELD_WHITELIST)[number]) ? value : DEFAULT_SEARCH_FIELD;
    }, [searchParams]);
    const searchKeywordParam = useMemo(() => searchParams?.get('searchKeyword') ?? '', [searchParams]);
    const [searchState, setSearchState] = useState<SearchType>({
        searchField: searchFieldParam,
        searchKeyword: searchKeywordParam,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => {
            if (prev[key] === value) {
                return prev;
            }
            return {
                ...prev,
                [key]: value,
            };
        });
    };

    const currentPage = useMemo(() => {
        const pageParam = Number(searchParams?.get('page'));
        return Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
    }, [searchParams]);

    const pageSize = useMemo(() => {
        const sizeParam = Number(searchParams?.get('size'));
        return Number.isFinite(sizeParam) && sizeParam > 0 ? sizeParam : 20;
    }, [searchParams]);

    const trimmedSearchKeyword = useMemo(() => searchKeywordParam.trim(), [searchKeywordParam]);
    const isSearching = trimmedSearchKeyword.length > 0;

    useEffect(() => {
        setSearchState((prev) => {
            if (prev.searchField === searchFieldParam && prev.searchKeyword === searchKeywordParam) {
                return prev;
            }
            return { searchField: searchFieldParam, searchKeyword: searchKeywordParam };
        });
    }, [searchFieldParam, searchKeywordParam]);

    const listParams = useMemo<PrivacyHistoryListParams>(() => {
        const params: PrivacyHistoryListParams = {
            page: isSearching ? 0 : currentPage - 1,
            size: isSearching ? SEARCH_FETCH_SIZE : pageSize,
        };

        if (trimmedSearchKeyword && SEARCH_FIELD_WHITELIST.includes(searchFieldParam as (typeof SEARCH_FIELD_WHITELIST)[number])) {
            (params as Record<string, string | number | undefined>)[searchFieldParam] = trimmedSearchKeyword;
        }

        return params;
    }, [currentPage, pageSize, searchFieldParam, trimmedSearchKeyword, isSearching]);

    const { data, isLoading, isError } = usePrivacyHistoryList(listParams);

    const serverTotalCount = data?.totalCount ?? 0;
    const serverTotalPages = Math.max(1, data?.totalPages ?? 1);
    const listData = data?.list ?? [];

    const filteredList = useMemo(() => {
        if (!isSearching) {
            return listData;
        }

        if (!SEARCH_FIELD_WHITELIST.includes(searchFieldParam as (typeof SEARCH_FIELD_WHITELIST)[number])) {
            return listData;
        }

        const targetField = searchFieldParam as keyof PrivacyHistoryItem;
        const lowerKeyword = trimmedSearchKeyword.toLowerCase();

        return listData.filter((item) => {
            const value = item[targetField];

            if (value === undefined || value === null) {
                return false;
            }

            const stringValue = value.toString().toLowerCase();
            return stringValue.includes(lowerKeyword);
        });
    }, [isSearching, listData, searchFieldParam, trimmedSearchKeyword]);

    const displayTotalCount = isSearching ? filteredList.length : serverTotalCount;
    const displayTotalPages = isSearching ? Math.max(1, Math.ceil(displayTotalCount / pageSize)) : serverTotalPages;
    const safeCurrentPage = Math.min(currentPage, displayTotalPages);

    const paginatedList = useMemo(() => {
        if (!isSearching) {
            return listData;
        }

        const startIndex = (safeCurrentPage - 1) * pageSize;
        return filteredList.slice(startIndex, startIndex + pageSize);
    }, [filteredList, isSearching, listData, pageSize, safeCurrentPage]);

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = (nextSearchState: SearchType) => {
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', '1');
        nextParams.set('size', pageSize.toString());
        const field = SEARCH_FIELD_WHITELIST.includes(nextSearchState.searchField as (typeof SEARCH_FIELD_WHITELIST)[number])
            ? nextSearchState.searchField
            : DEFAULT_SEARCH_FIELD;
        nextParams.set('searchField', field);

        const trimmed = nextSearchState.searchKeyword.trim();
        if (trimmed) {
            nextParams.set('searchKeyword', trimmed);
        } else {
            nextParams.delete('searchKeyword');
        }

        router.push(`${ISO.PRIVACY_HISTORY}?${nextParams.toString()}`);
    };

    const onPageChange = (pageNumber: number) => {
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', pageNumber.toString());
        nextParams.set('size', pageSize.toString());

        router.push(`${ISO.PRIVACY_HISTORY}?${nextParams.toString()}`);
    };

    return (
        <>
            <Title>개인정보조회 이력</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection data={paginatedList} totalCount={displayTotalCount} isLoading={isLoading} isError={isError} />
            <BottomSection currentPage={safeCurrentPage} onPageChange={onPageChange} renderCount={10} totalPages={displayTotalPages} hasData={displayTotalCount > 0} />
        </>
    );
};

export default PrivacyHistory;
