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
    keyword: string;
    startDate: string;
    endDate: string;
};

const CustomerServiceNotice = () => {
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    const {
        data: noticeApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['notices', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    boardType: 12,
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.boardList,
    });

    const noticeList = useMemo(() => {
        return noticeApiResponse?.content.map((item) => ({
            id: item.rowNum,
            boardId: item.boardId,
            siteCodeId: item.siteCodeId,
            title: item.title,
            viewCount: item.viewCount,
            faqClass: item.faqClass,
            processStatus: item.processStatus,
            secretFlag: item.secretFlag,
            visible: item.secretFlag === 'Y' ? '미노출' : '노출',
            potShowFlag: item.potShowFlag,
            downloadCount: item.downloadCount,
            publishedDate: dayjs(item.publishedDate).format('YYYY-MM-DD'),
            hasFile: item.hasFile,
            createdDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        }));
    }, [noticeApiResponse]);

    const onSubmit = async (data: SearchCondition) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : '',
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : '',
        };
        submittedCondition.current = { ...formattedData };
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : '';
        const startDateQuery = submittedCondition.current.startDate ? `&startDate=${encodeURIComponent(submittedCondition.current.startDate)}` : '';
        const endDateQuery = submittedCondition.current.endDate ? `&endDate=${encodeURIComponent(submittedCondition.current.endDate)}` : '';
        const newUrl = `${path}?page=1${startDateQuery}${endDateQuery}${keywordQuery}`;

        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>고객센터</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={noticeApiResponse?.totalElements} listData={noticeList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={noticeApiResponse?.totalPages} />
        </>
    );
};

export default CustomerServiceNotice;
