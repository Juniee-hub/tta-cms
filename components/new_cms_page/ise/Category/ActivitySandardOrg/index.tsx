'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import CreateModalContent from './CreateModalContent';
import EditModalContent from './EditModalContent';
import { StandardOrg } from '../api/codeManagement';

export interface SearchType {
    searchValue: string;
    sortCount: '10개' | '20개' | '40개';
    sortOption: '내림차순' | '오름차순';
    startDate: string | null;
    endDate: string | null;
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortOption: '내림차순',
    startDate: null,
    endDate: null,
};

const SORT_COUNT_MAP: Record<SearchType['sortCount'], number> = {
    '10개': 10,
    '20개': 20,
    '40개': 40,
};

const SEARCH_KEYWORD = 'orgNm';

const formatDisplayDate = (date?: Date | null) => {
    if (!date) return null;
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    return `${year}.${month}.${day}`;
};

const toQueryDate = (value?: string | null) => {
    if (!value) return undefined;
    return value.replace(/\./g, '-');
};

const toDisplayDateFromQuery = (value?: string | null) => {
    if (!value) return null;
    return value.replace(/-/g, '.');
};

const toSortOptionFromQuery = (direction?: string | null): SearchType['sortOption'] => {
    if (direction === 'ASC') return '오름차순';
    if (direction === 'DESC') return '내림차순';
    return DEFAULT_SEARCH_STATE.sortOption;
};

const toSortDirectionQuery = (option: SearchType['sortOption']) => (option === '오름차순' ? 'ASC' : 'DESC');

const toSortCountFromQuery = (sizeParam?: string | null): SearchType['sortCount'] => {
    if (!sizeParam) return DEFAULT_SEARCH_STATE.sortCount;
    const matched = Object.entries(SORT_COUNT_MAP).find(([, value]) => value === Number(sizeParam));
    return matched ? (matched[0] as SearchType['sortCount']) : DEFAULT_SEARCH_STATE.sortCount;
};

const buildQueryString = (page: number, filters: SearchType) => {
    const params = new URLSearchParams();
    params.set('page', page.toString());
    params.set('size', (SORT_COUNT_MAP[filters.sortCount] ?? 20).toString());
    if (filters.searchValue) {
        params.set('searchValue', filters.searchValue);
        params.set('searchKeyword', SEARCH_KEYWORD);
    }
    if (filters.startDate) {
        params.set('startDate', toQueryDate(filters.startDate)!);
    }
    if (filters.endDate) {
        params.set('endDate', toQueryDate(filters.endDate)!);
    }
    params.set('sortDirection', toSortDirectionQuery(filters.sortOption));
    return params.toString();
};

const ActivitySandardOrg = () => {
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [submittedFilters, setSubmittedFilters] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [modalState, setModalState] = useState({
        create: false,
        edit: false,
    });
    const [selectedOrg, setSelectedOrg] = useState<StandardOrg | null>(null);
    const [sortedOrgs, setSortedOrgs] = useState<StandardOrg[]>([]);
    const [originalOrgs, setOriginalOrgs] = useState<StandardOrg[]>([]);
    const [paginationMeta, setPaginationMeta] = useState({
        totalCount: 0,
        totalPages: 1,
        currentPage: 0,
    });

    const searchParams = useSearchParams();
    const currentPageParam = Number(searchParams?.get('page')) || 0; // 0-based
    const currentPage = currentPageParam < 0 ? 0 : currentPageParam;
    const router = useRouter();

    useEffect(() => {
        const nextFilters: SearchType = {
            searchValue: searchParams?.get('searchValue') || '',
            sortCount: toSortCountFromQuery(searchParams?.get('size')),
            sortOption: toSortOptionFromQuery(searchParams?.get('sortDirection')),
            startDate: toDisplayDateFromQuery(searchParams?.get('startDate')),
            endDate: toDisplayDateFromQuery(searchParams?.get('endDate')),
        };

        setSearchState((prev) => {
            if (
                prev.searchValue === nextFilters.searchValue &&
                prev.sortCount === nextFilters.sortCount &&
                prev.sortOption === nextFilters.sortOption &&
                prev.startDate === nextFilters.startDate &&
                prev.endDate === nextFilters.endDate
            ) {
                return prev;
            }
            return nextFilters;
        });

        setSubmittedFilters((prev) => {
            if (
                prev.searchValue === nextFilters.searchValue &&
                prev.sortCount === nextFilters.sortCount &&
                prev.sortOption === nextFilters.sortOption &&
                prev.startDate === nextFilters.startDate &&
                prev.endDate === nextFilters.endDate
            ) {
                return prev;
            }
            return nextFilters;
        });
    }, [searchParams]);

    const handleSearchChange = (key: keyof SearchType, value: string | null) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value as never,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        const nextPage = Math.max(pageNumber - 1, 0); // convert to zero-based
        const queryString = buildQueryString(nextPage, submittedFilters);
        router.push(`${ISE.CATEGORY.ACTIVITY_STANDARD_ORG}?${queryString}`);
    };

    const onClickCreate = () => {
        setModalState({ ...modalState, create: true });
    };

    const onClickEdit = (org: StandardOrg) => {
        setSelectedOrg(org);
        setModalState({ ...modalState, edit: true });
    };

    const onClose = ({ modal }: { modal: 'create' | 'edit' }) => {
        setModalState({ ...modalState, [modal]: false });
        if (modal === 'edit') {
            setSelectedOrg(null);
        }
    };

    const onStartDateChange = (value: Date) => {
        handleSearchChange('startDate', formatDisplayDate(value));
    };

    const onEndDateChange = (value: Date) => {
        handleSearchChange('endDate', formatDisplayDate(value));
    };

    const onSubmit = () => {
        const nextFilters = { ...searchState };
        setSubmittedFilters(nextFilters);
        const queryString = buildQueryString(0, nextFilters);
        router.push(`${ISE.CATEGORY.ACTIVITY_STANDARD_ORG}?${queryString}`);
    };

    const handleOrderChange = (newSortedOrgs: StandardOrg[], originalData: StandardOrg[]) => {
        setSortedOrgs(newSortedOrgs);
        setOriginalOrgs(originalData);
    };

    const handleResetOrder = () => {
        setSortedOrgs(originalOrgs);
    };

    const handleMetaChange = (meta: { totalCount: number; totalPages: number; currentPage: number }) => {
        setPaginationMeta(meta);
    };

    return (
        <>
            <Title>활동표준화기구</Title>
            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                onSubmit={onSubmit}
                onStartDateChange={onStartDateChange}
                onEndDateChange={onEndDateChange}
            />
            <TableSection 
                page={currentPage}
                filters={submittedFilters}
                onClickEdit={onClickEdit} 
                onOrderChange={handleOrderChange}
                externalSortedOrgs={sortedOrgs}
                onMetaChange={handleMetaChange}
            />
            <BottomSection 
                currentPage={paginationMeta.currentPage + 1}
                onPageChange={onPageChange} 
                onClickCreate={onClickCreate}
                sortedOrgs={sortedOrgs}
                onResetOrder={handleResetOrder}
                totalCount={paginationMeta.totalCount}
                totalPages={paginationMeta.totalPages}
            />
            <ModalLayout title="신규 등록" isOpen={modalState.create} onClose={() => onClose({ modal: 'create' })}>
                <CreateModalContent onClose={() => onClose({ modal: 'create' })} />
            </ModalLayout>
            <ModalLayout title="활동표준화기구 수정" isOpen={modalState.edit} onClose={() => onClose({ modal: 'edit' })}>
                {selectedOrg && <EditModalContent org={selectedOrg} onClose={() => onClose({ modal: 'edit' })} />}
            </ModalLayout>
        </>
    );
};

export default ActivitySandardOrg;
