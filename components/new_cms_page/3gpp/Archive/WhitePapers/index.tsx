'use client';

import { useMemo, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';

export type SearchCondition = {
    keyword: string; // 검색어
    dataType: string;
    startDate: string; // 등록 시작일
    endDate: string; // 등록 종료일
};

const ArchiveWhitePapers = () => {
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    const {
        data: papersApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['white-papers', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/white-newss`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    wnType: 'W',
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.dataType && { dataType: submittedCondition.current.dataType }),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.dataList,
    });

    const handleDataTypeLabel = (dataType: string) => {
        let dataTypeLabel = '';
        switch (dataType) {
            case 'FILE':
                dataTypeLabel = 'File';
                break;
            case 'LINK':
                dataTypeLabel = 'Link';
                break;
            default:
        }
        return dataTypeLabel;
    };

    const paperList = useMemo(
        () =>
            papersApiResponse?.content.map((item) => ({
                id: item.rowNum,
                wnSeq: item.wnSeq,
                wnType: item.wnType,
                title: item.title,
                publisher: item.publisher,
                publishedDt: item.publishedDt,
                dataType: item.dataType,
                dataTypeLabel: handleDataTypeLabel(item.dataType),
                isUsed: item.isUsed,
                createdDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            })),
        [papersApiResponse]
    );

    const onSubmit = async (data: SearchCondition) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : '',
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : '',
        };
        submittedCondition.current = { ...formattedData };
        const dataTypeQuery = submittedCondition.current.dataType ? `&dataType=${encodeURIComponent(submittedCondition.current.dataType)}` : "";
        const startDateQuery = submittedCondition.current.startDate ? `&startDate=${encodeURIComponent(submittedCondition.current.startDate)}` : "";
        const endDateQuery = submittedCondition.current.endDate ? `&endDate=${encodeURIComponent(submittedCondition.current.endDate)}` : "";
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const newUrl = `${path}?page=1${dataTypeQuery}${startDateQuery}${endDateQuery}${keywordQuery}`;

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
            <TableSection totalCount={papersApiResponse?.totalElements} listData={paperList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={papersApiResponse?.totalPages} />
        </>
    );
};

export default ArchiveWhitePapers;
