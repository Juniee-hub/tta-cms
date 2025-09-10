'use client';

import Title from '@/components/ui/new-cms/Title';
import dayjs from 'dayjs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import LoadingDialog from '@/components/common/form/Loading';
import { ceil } from 'lodash';

export interface SearchType {
    searchValue: string;
}

export type SearchCondition = {
    startDate: string;
    endDate: string;
    keyword: string;
};

const IMofTTA = () => {
    // NEW
    const path = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    //Data Fetching
    const {
        data: responseData,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['imOfTta', currentPage, submittedCondition.current.keyword, submittedCondition.current.startDate, submittedCondition.current.endDate],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/individual-members`;

            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage,
                    size: pageSize,
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.imList,
    });

    const trimmedDataList = responseData?.content.map((item) => ({
        id: item.rowNum,
        previewSrc: `${process.env.NEXT_PUBLIC_3GPP_FILE_URL}/${item.imageUrl}`,
        organizationName: item.name,
        href: item.linkUrl,
        visible: item.isUsed,
        registerDate: item.createdDate,
        order: 0,
    }));

    // OLD
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        const submitData = {
            startDate: dayjs(startDate).format('YYYY-MM-DD') || '',
            endDate: dayjs(endDate).format('YYYY-MM-DD') || '',
            ...searchState,
        };
        console.log('submitData', submitData);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>3GPP Members</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onStartDateChange={setStartDate} onEndDateChange={setEndDate} onSubmit={onSubmit} />
            <TableSection totalCount={responseData.totalElements} listData={trimmedDataList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(responseData.totalElements / pageSize)} />
        </>
    );
};

export default IMofTTA;
