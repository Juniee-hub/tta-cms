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
import { ceil } from 'lodash';

export interface SearchType {
    category: string;
    distinction: string;
    searchValue: string;
}

export type FormData = {
    category: number;
    contentsType: string;
    // state: string;
    startDate: Date | null;
    endDate: Date | null;
    searchValue: string;
};

const MainContent = () => {
    // New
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
        queryKey: ['main-contents', currentPage, submittedCondition.current], // TODO : 검색 조건 추가
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    //search condition
                    ...(submittedCondition.current.category && { category: submittedCondition.current.category }),
                    ...(submittedCondition.current.contentsType && { contentsType: submittedCondition.current.contentsType }), // TODO : 대문자 로 넘어가는지 확인
                    // ...(submittedCondition.current.state && { state: submittedCondition.current.state } ),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }), // TODO : 날짜 양식 확인
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }), // TODO : 날짜 양식 확인
                    ...(submittedCondition.current.searchValue && { keyword: submittedCondition.current.searchValue }),
                },
            });
            console.log('response.data.data.mcList :', response.data.data.mcList);
            return response.data.data.mcList;
        },
    });

    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any, index: number) => ({
            ...item,
            id: item.rowNum,
            mainContentSeq: item.mainContentSeq,
            title: item.title,
            categorySeq: item.categorySeq,
            category: item.categoryNm,
            contentsType: item.contentsType,
            viewCount: item.viewCount,
            downloadCount: item.downloadCount,
            state: item.isUsed === 'Y' ? '노출' : '미노출',
            registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            updatedDate: dayjs(item.updatedDate).format('YYYY-MM-DD HH:mm:ss'),
            dragId: item.displayOrder,
        }));
    }, [rawData]);

    // 검색 수행
    const onSubmit = async (data: FormData) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };
        // @ts-ignore
        submittedCondition.current = { ...formattedData };
        console.log('submittedCondition.current :', submittedCondition.current);
        await refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            <Title>컨텐츠 관리</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={rawData.totalElements} listData={transformedData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(rawData.totalElements / pageSize)} />
        </>
    );
};

export default MainContent;
