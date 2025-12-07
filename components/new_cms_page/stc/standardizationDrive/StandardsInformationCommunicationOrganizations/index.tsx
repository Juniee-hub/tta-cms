'use client';
import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';


export interface SearchType {
    standardSort: string;
    lang: string;
    standardNum: string;
    subjectCode: string;
    korStandardName: string;
    enactmentRevisionClassification: string;
    engStandardName: string;
    standardDateRangeStart?: Date;
    standardDateRangeEnd?: Date;
    ifFile: string;
    isAbolish: string;
    sortCode: string;
    kcsStandard: string;
    financePG: string;
    chargeTC: string;
    chargePG: string;
    informationCommunicationSortFunctionDomainBigCate: string;
    informationCommunicationSortFunctionDomainBigText: string;
    informationCommunicationSortFunctionDomainMidCate: string;
    informationCommunicationSortFunctionDomainMidText: string;
    informationCommunicationSortTechnologyDomainBigCate: string;
    informationCommunicationSortTechnologyDomainBigText: string;
    informationCommunicationSortTechnologyDomainMidCate: string;
    informationCommunicationSortTechnologyDomainMidText: string;
}


interface TableDataType {
    totalCount: number
}

const TITLE = `정보통신단체표준`;

const StandardsInformationCommunicationOrganizations = () => {
    const pageSize = 10;

    const searchParams = useSearchParams();
    const router = useRouter();
    const initialSearchState = {
        standardSort: `표준`,
        lang: `국문`,
        standardNum: ``,
        subjectCode: ``,
        korStandardName: ``,
        enactmentRevisionClassification: `선택`,
        engStandardName: ``,
        standardDateRangeStart: undefined,
        standardDateRangeEnd: undefined,
        ifFile: `선택`,
        isAbolish: `선택`,
        sortCode: `선택`,
        kcsStandard: `선택`,
        financePG: `선택`,
        chargeTC: `선택`,
        chargePG: `선택`,
        informationCommunicationSortFunctionDomainBigCate: ``,
        informationCommunicationSortFunctionDomainBigText: ``,
        informationCommunicationSortFunctionDomainMidCate: ``,
        informationCommunicationSortFunctionDomainMidText: ``,
        informationCommunicationSortTechnologyDomainBigCate: ``,
        informationCommunicationSortTechnologyDomainBigText: ``,
        informationCommunicationSortTechnologyDomainMidCate: ``,
        informationCommunicationSortTechnologyDomainMidText: ``,
    };

    const [searchState, setSearchState] = useState<SearchType>(initialSearchState);


    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    });

    const onSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const currentPage = Number(searchParams?.get('page')) || 1;



    const { mutateAsync: downloadExcel } = useMutation({
        mutationFn: async () => {
            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/association-standard/list/excel1`, {
                pageSize,
                currentPage
            })
            return (await response).data;
        }
    })


    const { mutateAsync: downloadExcelIncludeTask } = useMutation({
        mutationFn: async () => {
            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/association-standard/list/excel2`, {
                pageSize,
                currentPage,
            })
            return (await response).data;
        }
    })
    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
        refetch();
    };

    function onResetSearchState() {
        setSearchState(initialSearchState);
    }

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/standardizationDrive/standardsInformationCommunicationOrganizations?page=${pageNumber}`);
    };

    const {
        data: standardAssociationStandardApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-association-standard-list', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/association-standard/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
            });

            setTableData({
                totalCount: response.data.body.totalCnt
            })

            return response.data;
        },
        select: (data) => data.body.list.map((item) => ({
            ...item,
            id: item.pk
        })),
    });

    const ids = (standardAssociationStandardApiResponse ?? []).map((item) => item.pk);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} onReset={onResetSearchState} />
            <TableSection
                mockData={standardAssociationStandardApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onDownloadExcel={downloadExcel}
                onDownloadExcelIncludeTask={downloadExcelIncludeTask}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
            />
        </>
    );
};

export default StandardsInformationCommunicationOrganizations;
