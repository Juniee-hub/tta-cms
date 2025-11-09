'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetAnnualActivityPlanList } from '../hooks/useAdditionalActivitiesQueries';
import type { GetAnnualActivityPlanListParams } from '../api/additionalActivities';

export interface SearchType {
    searchValue: string;
    sortCount: '10개' | '20개' | '40개';
    sortType: '등록일시' | '이름';
    sortOption: '내림차순' | '오름차순';
    type: '전체' | '아이디' | '이름' | '소속' | '년도';
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortType: '등록일시',
    sortOption: '내림차순',
    type: '전체',
};

const SORT_COUNT_MAP: Record<SearchType['sortCount'], number> = {
    '10개': 10,
    '20개': 20,
    '40개': 40,
};

const SORT_TYPE_MAP: Record<SearchType['sortType'], 'REG_DD' | 'NM'> = {
    '등록일시': 'REG_DD',
    '이름': 'NM',
};

const SORT_OPTION_MAP: Record<SearchType['sortOption'], 'ASC' | 'DESC'> = {
    '내림차순': 'DESC',
    '오름차순': 'ASC',
};

const SEARCH_PARAM_KEY_MAP: Record<Exclude<SearchType['type'], '전체'>, 'loginId' | 'nm' | 'unit' | 'yy'> = {
    '아이디': 'loginId',
    '이름': 'nm',
    '소속': 'unit',
    '년도': 'yy',
};

const RESOLVED_TYPE_OPTIONS: SearchType['type'][] = ['전체', '아이디', '이름', '소속', '년도'];

const resolveSearchParam = (filters: SearchType) => {
    const trimmedValue = filters.searchValue.trim();

    if (!trimmedValue) {
        return {
            key: null as const,
            value: '',
            keyword: '',
        };
    }

    if (filters.type === '전체') {
        if (/^\d{4}$/.test(trimmedValue)) {
            return {
                key: 'yy' as const,
                value: trimmedValue,
                keyword: trimmedValue,
            };
        }

        return {
            key: 'nm' as const,
            value: trimmedValue,
            keyword: trimmedValue,
        };
    }

    const key = SEARCH_PARAM_KEY_MAP[filters.type];

    return {
        key,
        value: trimmedValue,
        keyword: trimmedValue,
    };
};

const parseSortParam = (sort?: string | null): { sortType: SearchType['sortType']; sortOption: SearchType['sortOption'] } => {
    if (!sort) {
        return { sortType: DEFAULT_SEARCH_STATE.sortType, sortOption: DEFAULT_SEARCH_STATE.sortOption };
    }

    const [field, direction] = sort.split('_');

    const sortType =
        field === 'NM'
            ? '이름'
            : field === 'REG' || field === 'REG_DD'
            ? '등록일시'
            : DEFAULT_SEARCH_STATE.sortType;

    const sortOption = direction === 'ASC' ? '오름차순' : '내림차순';

    return { sortType, sortOption };
};

const parseSizeParam = (size?: string | null): SearchType['sortCount'] => {
    if (!size) return DEFAULT_SEARCH_STATE.sortCount;
    const numeric = Number(size);
    const match = (Object.entries(SORT_COUNT_MAP) as Array<[SearchType['sortCount'], number]>).find(
        ([, value]) => value === numeric
    );
    return match ? match[0] : DEFAULT_SEARCH_STATE.sortCount;
};

const buildSortParam = (sortType: SearchType['sortType'], sortOption: SearchType['sortOption']) => {
    const field = SORT_TYPE_MAP[sortType];
    const direction = SORT_OPTION_MAP[sortOption];
    return `${field}_${direction}`;
};

const buildQueryString = (page: number, filters: SearchType) => {
    const params = new URLSearchParams();
    params.set('page', page.toString());
    params.set('size', SORT_COUNT_MAP[filters.sortCount].toString());
    params.set('sort', buildSortParam(filters.sortType, filters.sortOption));
    params.set('type', filters.type);

    const { key, value, keyword } = resolveSearchParam(filters);

    if (keyword) {
        params.set('keyword', keyword);
    }

    if (key && value) {
        params.set(key, value);
    }

    return params.toString();
};

const AnnualActivityPlan = () => {
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [submittedFilters, setSubmittedFilters] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });

    const searchParams = useSearchParams();
    const rawPageParam = Number(searchParams?.get('page')) || 1;
    const currentPage = rawPageParam < 1 ? 1 : rawPageParam;
    const router = useRouter();

    useEffect(() => {
        const sizeParam = searchParams?.get('size');
        const sortParam = searchParams?.get('sort');
        const loginIdParam = searchParams?.get('loginId') || '';
        const nameParam = searchParams?.get('nm') || '';
        const unitParam = searchParams?.get('unit') || '';
        const yearParam = searchParams?.get('yy') || '';
        const keywordParam = searchParams?.get('keyword') || '';
        const typeParamRaw = searchParams?.get('type') as SearchType['type'] | null;

        const { sortType, sortOption } = parseSortParam(sortParam);
        const sortCount = parseSizeParam(sizeParam);

        const normalizedType = typeParamRaw && RESOLVED_TYPE_OPTIONS.includes(typeParamRaw) ? typeParamRaw : undefined;

        let type: SearchType['type'] = normalizedType ?? DEFAULT_SEARCH_STATE.type;
        let searchValue = '';

        if (!normalizedType) {
            if (loginIdParam) {
                type = '아이디';
                searchValue = loginIdParam;
            } else if (nameParam) {
                type = '이름';
                searchValue = nameParam;
            } else if (unitParam) {
                type = '소속';
                searchValue = unitParam;
            } else if (yearParam) {
                type = '년도';
                searchValue = yearParam;
            } else if (keywordParam) {
                type = '전체';
                searchValue = keywordParam;
            }
        } else {
            switch (normalizedType) {
                case '아이디':
                    searchValue = loginIdParam || keywordParam;
                    break;
                case '이름':
                    searchValue = nameParam || keywordParam;
                    break;
                case '소속':
                    searchValue = unitParam || keywordParam;
                    break;
                case '년도':
                    searchValue = yearParam || keywordParam;
                    break;
                case '전체':
                    searchValue = keywordParam || loginIdParam || nameParam || unitParam || yearParam;
                    break;
                default:
                    searchValue = keywordParam;
            }
        }

        const nextState: SearchType = {
            searchValue,
            sortCount,
            sortType,
            sortOption,
            type,
        };

        setSearchState((prev) => (JSON.stringify(prev) === JSON.stringify(nextState) ? prev : nextState));
        setSubmittedFilters((prev) => (JSON.stringify(prev) === JSON.stringify(nextState) ? prev : nextState));
    }, [searchParams]);

    const pageSize = SORT_COUNT_MAP[submittedFilters.sortCount];
    const sortParam = buildSortParam(submittedFilters.sortType, submittedFilters.sortOption);
    const trimmedSearchValue = submittedFilters.searchValue.trim();
    const { key: searchParamKey, value: searchParamValue, keyword: keywordValue } = resolveSearchParam(submittedFilters);
    const requestParams: GetAnnualActivityPlanListParams = {
        sort: sortParam,
        page: currentPage - 1,
        size: pageSize,
    };

    if (keywordValue) {
        requestParams.keyword = keywordValue;
    }

    if (searchParamKey && searchParamValue) {
        requestParams[searchParamKey] = searchParamValue;
    }

    // 연간 활동 계획서 목록 조회
    const { data: listData, isLoading } = useGetAnnualActivityPlanList(requestParams);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        const queryString = buildQueryString(pageNumber, submittedFilters);
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}?${queryString}`);
    };

    const onSubmit = () => {
        const nextFilters = { ...searchState };
        setSubmittedFilters(nextFilters);
        const queryString = buildQueryString(1, nextFilters);
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}?${queryString}`);
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>연간 활동 계획서</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                data={listData?.content || []}
                totalCount={totalCount}
                isLoading={isLoading}
                page={currentPage - 1}
                pageSize={pageSize}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                totalPages={totalPages}
                totalCount={totalCount}
            />
        </>
    );
};

export default AnnualActivityPlan;
