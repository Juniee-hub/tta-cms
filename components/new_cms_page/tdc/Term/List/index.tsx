'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Button from '@/components/ui/new-cms/Button';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { ChevronDownIcon } from '@radix-ui/react-icons';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import ActionSection from './ActionSection';
import BottomSection from './BottomSection';
import DetailSearchSection from './DetailSearchSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import TermComparisonModalContent from './TermComparisonModalContent';
import TermHistoryModalContent from './TermHistoryModalContent';

export interface SearchType {
    match: string;
    title: string;
    content: string;
    termNumberFront: string;
    termNumberBack: string;
    history: boolean;
    isNewNotice: boolean;
    note: string;
    sourceContent: string;
    termContent: string;
    sort: string;
    state: string;
    mainCategory: string;
    subCategory: string;
    count: string;
    committee: string;
    imageOption: string;
    searchValue: string;
}

const TermList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        match: '선택',
        sort: '선택',
        state: '전체',
        mainCategory: '선택',
        subCategory: '선택',
        count: '20',
        title: '',
        content: '',
        termNumberFront: '',
        termNumberBack: '',
        note: '',
        sourceContent: '',
        termContent: '',
        history: false,
        isNewNotice: false,
        committee: '전체',
        imageOption: '전체',
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [isDetailSearchOpen, setIsDetailSearchOpen] = useState(false);
    const [isComparisonModal, setIsComparisonModal] = useState(false);
    const [isHistoryModal, setIsHistoryModal] = useState(false);

    const [compareTermNumbers, setCompareTermNumbers] = useState<string[]>(['']);
    const [historyTermNumber, setHistoryTermNumber] = useState<string>('');

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const pageSize = parseInt(searchState.count || '20');
    const blockSize = 10;

    const { data, isLoading } = useQuery({
        queryKey: ['termList', currentPage, searchState],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/search`, {
                params: {
                    page: currentPage,
                    size: pageSize,
                    source: searchState.sourceContent || undefined,
                    termDiscussion: searchState.termContent || undefined,
                    memberNm: searchState.searchValue || undefined,
                    memberCd: searchState.committee !== '전체' ? searchState.committee : undefined,
                    isNewNotice: searchState.isNewNotice,
                    remarkKeyword: searchState.note || undefined,
                    divBigCd: searchState.mainCategory !== '선택' ? searchState.mainCategory : undefined,
                    divSmlCd: searchState.subCategory !== '선택' ? searchState.subCategory : undefined,
                    sortOrder: searchState.sort !== '선택' ? searchState.sort : undefined,
                    wordStatusCd: searchState.state !== '전체' ? searchState.state : undefined,
                    historySearch: searchState.history,
                    subjectSearchType: searchState.match !== '선택' ? searchState.match : undefined,
                    wordSeqFrom: searchState.termNumberFront || undefined,
                    wordSeqTo: searchState.termNumberBack || undefined,
                    contentsKeyword: searchState.content || undefined,
                    subjectKeyword: searchState.title || undefined,
                    regDateFrom: startDate ? dayjs(startDate).format('YYYY-MM-DD') : undefined,
                    regDateTo: endDate ? dayjs(endDate).format('YYYY-MM-DD') : undefined,
                },
            });
            return data.result;
        },
        initialData: {
            items: [],
            pagination: {
                totalCount: 0,
                currentPage: 1,
                pageSize: pageSize,
                totalPages: 0,
            },
        },
        select: (data) => {
            const { items, pagination } = data;

            const newItems = items.map((item: any) => {
                return {
                    ...item,
                    id: item.wordSeq,
                    state: item.wordStatusCdNm,
                    koTitle: item.fnlKorSubject,
                    enTitle: item.fnlEngSubject,
                    abbreviation: item.korSubject,
                    mainCategory: item.divBigCdNm,
                    subCategory: item.divSmlCdNm,
                    date: dayjs(item.regDate).format('YYYY-MM-DD'),
                    acceptDate: dayjs(item.setDate).format('YYYY-MM-DD'),
                    committee: item.memberNm,
                };
            });

            return { items: newItems, pagination };
        },
    });

    const listData = useMemo(() => {
        return data.items.map((item: any, index: number) => {
            return {
                ...item,
                id: data.pagination.totalCount - ((currentPage - 1) * parseInt(String(pageSize)) + index),
            };
        });
    }, [currentPage, data, pageSize]);

    const allExcelDownLoad = async () => {
        await axios
            .get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/list/downloadAll`, {
                params: {
                    page: currentPage,
                    size: pageSize,
                    source: searchState.sourceContent || undefined,
                    termDiscussion: searchState.termContent || undefined,
                    memberNm: searchState.searchValue || undefined,
                    memberCd: searchState.committee !== '전체' ? searchState.committee : undefined,
                    isNewNotice: searchState.isNewNotice,
                    remarkKeyword: searchState.note || undefined,
                    divBigCd: searchState.mainCategory !== '선택' ? searchState.mainCategory : undefined,
                    divSmlCd: searchState.subCategory !== '선택' ? searchState.subCategory : undefined,
                    sortOrder: searchState.sort !== '선택' ? searchState.sort : undefined,
                    wordStatusCd: searchState.state !== '전체' ? searchState.state : undefined,
                    historySearch: searchState.history,
                    subjectSearchType: searchState.match !== '선택' ? searchState.match : undefined,
                    wordSeqFrom: searchState.termNumberFront || undefined,
                    wordSeqTo: searchState.termNumberBack || undefined,
                    contentsKeyword: searchState.content || undefined,
                    subjectKeyword: searchState.title || undefined,
                    regDateFrom: startDate ? dayjs(startDate).format('YYYY-MM-DD') : undefined,
                    regDateTo: endDate ? dayjs(endDate).format('YYYY-MM-DD') : undefined,
                },
                responseType: 'blob',
            })
            .then((response) => {
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `용어목록_${dayjs().format('YYYYMMDD')}.xlsx`);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
            });
    };

    const selectedExcelDownLoad = async () => {
        await axios
            .get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/list/downloadSelected`, {
                params: {
                    wordSeqList: selectedRows.join(','),
                },
                responseType: 'blob',
            })
            .then((response) => {
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `선택 용어목록_${dayjs().format('YYYYMMDD')}.xlsx`);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
            });
    };

    const handleDetailSearchClick = () => {
        setIsDetailSearchOpen((prev) => !prev); // 상태 토글
    };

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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>용어 목록</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onStartDateChange={setStartDate} onEndDateChange={setEndDate} onSubmit={onSubmit} />
            <Button width="w-[100px]" fontWeight="bold" onClick={handleDetailSearchClick} className="justify-start border-none">
                상세검색
                <ChevronDownIcon className={`${isDetailSearchOpen ? 'rotate-180' : ''} ml-2 size-5 text-black transition-transform duration-150`} />
            </Button>
            {isDetailSearchOpen && <DetailSearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />}
            <ActionSection
                selectedRows={selectedRows}
                setIsComparisonModalOpen={setIsComparisonModal}
                setIsHistoryModalOpen={setIsHistoryModal}
                setCompareTermNumbers={setCompareTermNumbers}
                setHistoryTermNumber={setHistoryTermNumber}
            />
            <TableSection
                totalCount={data.pagination.totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                listData={listData}
                allExcelDownLoad={allExcelDownLoad}
                selectedExcelDownLoad={selectedExcelDownLoad}
            />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(data.pagination.totalCount / pageSize)} />
            {isComparisonModal && <TermComparisonModalContent isOpen={isComparisonModal} onClose={() => setIsComparisonModal(false)} compareTermNumber={compareTermNumbers} />}
            {isHistoryModal && <TermHistoryModalContent isOpen={isHistoryModal} onClose={() => setIsHistoryModal(false)} historyTermNumber={historyTermNumber} />}
        </>
    );
};

export default TermList;
