'use client';

import { useMemo, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';
import axios from '@/lib/axios';

export type SearchCondition = {
    keyword: string;
    startDate: string;
    endDate: string;
};

const ArchiveLibrary = () => {
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    const {
        data: simulatorsApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['simulators', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/simulators`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.simulatorList,
    });

    const simulatorList = useMemo(
        () =>
            simulatorsApiResponse?.content.map((item) => ({
                id: item.rowNum,
                simulatorSeq: item.simulatorSeq,
                categorySeq: item.categorySeq,
                categoryNm: item.categoryNm,
                name: item.name,
                releasedAt: item.releasedAt,
                downloadCount: item.downloadCount,
                createdDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            })),
        [simulatorsApiResponse]
    );

    const onSubmit = async (data: SearchCondition) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : '',
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : '',
        };
        submittedCondition.current = { ...formattedData };
        const startDateQuery = submittedCondition.current.startDate ? `&startDate=${encodeURIComponent(submittedCondition.current.startDate)}` : "";
        const endDateQuery = submittedCondition.current.endDate ? `&endDate=${encodeURIComponent(submittedCondition.current.endDate)}` : "";
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const newUrl = `${path}?page=1${startDateQuery}${endDateQuery}${keywordQuery}`;

        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>Archive</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={simulatorsApiResponse?.totalElements} listData={simulatorList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={simulatorsApiResponse?.totalPages} />
        </>
    );
};

export default ArchiveLibrary;
