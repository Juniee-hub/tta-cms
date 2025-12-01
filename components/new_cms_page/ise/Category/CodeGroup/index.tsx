'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import { CATEGORY } from '@/lib/data/ise/dropdown';

export interface SearchType {
    searchValue: string;
    sortCount: string;
    sortType: string;
    sortOption: string;
}

const DEFAULT_SORT_COUNT = '20개';
const DEFAULT_SORT_TYPE = '등록일시';
const DEFAULT_SORT_OPTION = '내림차순';

// 정렬 옵션을 API 형식으로 변환
const convertSortToApiFormat = (sortType: string, sortOption: string): string => {
    const fieldMap: Record<string, string> = {
        '등록일시': 'REG_DD',
        '코드그룹명': 'CODE_GRP_NM',
    };

    const direction = sortOption === '내림차순' ? 'DESC' : 'ASC';
    const field = fieldMap[sortType] || 'REG_DD';

    return `${field}_${direction}`;
};

const CodeGroup = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    // URL 파라미터에서 정렬 값 가져오기
    const sortCountParam = useMemo(() => {
        const value = searchParams?.get('sortCount') || DEFAULT_SORT_COUNT;
        return CATEGORY.SORT_COUNT.includes(value) ? value : DEFAULT_SORT_COUNT;
    }, [searchParams]);

    const sortTypeParam = useMemo(() => {
        const value = searchParams?.get('sortType') || DEFAULT_SORT_TYPE;
        return CATEGORY.CODE_GROUP.SORT_TYPE.includes(value) ? value : DEFAULT_SORT_TYPE;
    }, [searchParams]);

    const sortOptionParam = useMemo(() => {
        const value = searchParams?.get('sortOption') || DEFAULT_SORT_OPTION;
        return CATEGORY.SORT_OPTION.includes(value) ? value : DEFAULT_SORT_OPTION;
    }, [searchParams]);

    const searchValueParam = useMemo(
        () => searchParams?.get('searchValue') || '',
        [searchParams]
    );

    const currentPage = useMemo(() => {
        const pageParam = Number(searchParams?.get('page'));
        return Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
    }, [searchParams]);

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: searchValueParam,
        sortCount: sortCountParam,
        sortType: sortTypeParam,
        sortOption: sortOptionParam,
    });

    // URL 파라미터 변경 시 상태 동기화
    useEffect(() => {
        setSearchState({
            searchValue: searchValueParam,
            sortCount: sortCountParam,
            sortType: sortTypeParam,
            sortOption: sortOptionParam,
        });
    }, [sortCountParam, sortTypeParam, sortOptionParam, searchValueParam]);

    const pageSize = useMemo(() => {
        return parseInt(sortCountParam.replace('개', ''), 10) || 20;
    }, [sortCountParam]);

    const sortParam = useMemo(() => {
        return convertSortToApiFormat(sortTypeParam, sortOptionParam);
    }, [sortTypeParam, sortOptionParam]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));

        // 정렬 관련 변경 시 즉시 URL 업데이트
        if (key !== 'searchValue') {
            const nextParams = new URLSearchParams(searchParams?.toString());
            nextParams.set('page', '0'); // 정렬 변경 시 첫 페이지로
            nextParams.set(key, value);
            router.push(`${pathname}?${nextParams.toString()}`);
        }
    };

    const onPageChange = (pageNumber: number) => {
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', pageNumber.toString());
        router.push(`${pathname}?${nextParams.toString()}`);
    };

    const onSubmit = () => {
        // 검색 실행
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', '0'); // 검색 시 첫 페이지로
        nextParams.set('searchValue', searchState.searchValue);
        // 정렬 값 유지
        nextParams.set('sortCount', sortCountParam);
        nextParams.set('sortType', sortTypeParam);
        nextParams.set('sortOption', sortOptionParam);
        router.push(`${pathname}?${nextParams.toString()}`);
    };

    return (
        <>
            <Title>코드그룹</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                page={currentPage}
                size={pageSize}
                searchValue={searchValueParam}
                sort={sortParam}
                onPageChange={onPageChange}
            />
        </>
    );
};

export default CodeGroup;
