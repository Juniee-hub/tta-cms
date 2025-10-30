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

export type FormData = {
    category: number;
    contentsType: string;
    // state: string;
    startDate: string | null;
    endDate: string | null;
    searchValue: string;
};

const MainContent = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // Search Section
    const submittedCondition = useRef<Partial<FormData>>({});

    // Data Fetching
    const {
        data: rawData,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['main-contents', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    ...(submittedCondition.current.category && { category: submittedCondition.current.category }),
                    ...(submittedCondition.current.contentsType && { contentsType: submittedCondition.current.contentsType }),
                    // ...(submittedCondition.current.state && { state: submittedCondition.current.state } ),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                    ...(submittedCondition.current.searchValue && { keyword: submittedCondition.current.searchValue }),
                },
            });
            return response.data.data.mcList;
        },
    });

    const handleContentsType = (type: string) => {
        let contentsTypeLabel = '';
        switch (type) {
            case 'FILE':
                contentsTypeLabel = 'File';
                break;
            case 'LINK':
                contentsTypeLabel = 'Link';
                break;
            case 'YOUTUBE':
                contentsTypeLabel = 'Youtube';
                break;
            default:
        }
        return contentsTypeLabel;
    };

    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item) => ({
            ...item,
            id: item.rowNum,
            mainContentSeq: item.mainContentSeq,
            title: item.title,
            categorySeq: item.categorySeq,
            category: item.categoryNm,
            contentsType: item.contentsType,
            contentsTypeLabel: handleContentsType(item.contentsType),
            viewCount: item.viewCount,
            downloadCount: item.downloadCount,
            isUsed: item.isUsed,
            state: item.isUsed === 'Y' ? '노출' : '미노출',
            registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            updatedDate: dayjs(item.updatedDate).format('YYYY-MM-DD HH:mm:ss'),
            dragId: item.displayOrder,
        }));
    }, [rawData]);

    const onSubmit = async (data: FormData) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };
        submittedCondition.current = { ...formattedData };

        await refetch();
        const keywordQuery = submittedCondition.current.searchValue ? `&keyword=${encodeURIComponent(submittedCondition.current.searchValue)}` : "";
        const categoryQuery = submittedCondition.current.category ? `&category=${encodeURIComponent(submittedCondition.current.category)}` : "";
        const contentsTypeQuery = submittedCondition.current.contentsType ? `&contentsType=${encodeURIComponent(submittedCondition.current.contentsType)}` : "";
        const startDateQuery = submittedCondition.current.startDate ? `&startDate=${encodeURIComponent(submittedCondition.current.startDate)}` : "";
        const endDateQuery = submittedCondition.current.endDate ? `&endDate=${encodeURIComponent(submittedCondition.current.endDate)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}${categoryQuery}${contentsTypeQuery}${startDateQuery}${endDateQuery}`;

        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>컨텐츠 관리</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={rawData?.totalElements} listData={transformedData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={rawData?.totalPages} />
        </>
    );
};

export default MainContent;
