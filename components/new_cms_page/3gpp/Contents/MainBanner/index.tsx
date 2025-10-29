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

const MainBanner = () => {
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');

    const {
        data: bannerApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['banners', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/banners`;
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
        select: (data) => data.data.bannerList,
    });

    const bannerList = useMemo(
        () =>
            bannerApiResponse?.content.map((item) => ({
                id: item.rowNum,
                bannerId: item.bannerId,
                title: item.title,
                activeFlag: item.activeFlag,
                visible: item.activeFlag === 'Y' ? '사용' : '미사용',
                createdDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
                imageInfoList: item.imageInfoList.map((imageInfo) => ({
                    imageApi: imageInfo.imageApi,
                    imageName: imageInfo.imageName,
                })),
                previewSrc: item.imageInfoList.length > 0 ? `${fileBaseUrl}${item.imageInfoList[0].imageApi}` : '',
            })),
        [bannerApiResponse, fileBaseUrl]
    );

    const onSubmit = async (data: SearchCondition) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : '',
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : '',
        };
        submittedCondition.current = { ...formattedData };
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const startDateQuery = submittedCondition.current.startDate ? `&startDate=${encodeURIComponent(submittedCondition.current.startDate)}` : "";
        const endDateQuery = submittedCondition.current.endDate ? `&endDate=${encodeURIComponent(submittedCondition.current.endDate)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}${startDateQuery}${endDateQuery}`;
        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>메인 배너 관리</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={bannerApiResponse?.totalElements} listData={bannerList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={bannerApiResponse?.totalPages} />
        </>
    );
};

export default MainBanner;
