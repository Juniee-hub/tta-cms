'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useRef } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

dayjs.extend(utc);

export type FormData = {
    typeSeq: number | null
    groupSeq: number | null;
    fileType: string | null;
    docNum: string;
    specNum: string;
    version: string;
    startDate: string | null;
    endDate: string | null;
    keyword: string;
};
const TechDocument = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const submittedKeyword = useRef<Partial<FormData>>({});

    const {
        data: rawData,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['documents', searchParams?.get('page'), submittedKeyword.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    // 문서 유형(코드)
                    ...(submittedKeyword.current.typeSeq && { typeSeq: submittedKeyword.current.typeSeq }),
                    // 담당 그룹(코드)
                    ...(submittedKeyword.current.groupSeq && { groupSeq: submittedKeyword.current.groupSeq }),
                    // 파일 형태
                    ...(submittedKeyword.current.fileType && { fileType: submittedKeyword.current.fileType }),
                    // 문서 번호
                    ...(submittedKeyword.current.docNum && { docNum: submittedKeyword.current.docNum }),
                    // 규격 번호
                    ...(submittedKeyword.current.specNum && { specNum: submittedKeyword.current.specNum }),
                    // 규격버전
                    ...(submittedKeyword.current.version && { version: submittedKeyword.current.version }),
                    // 등록일
                    ...(submittedKeyword.current.startDate && dayjs(submittedKeyword.current.startDate).isValid() && { startDate: submittedKeyword.current.startDate }),
                    ...(submittedKeyword.current.endDate && dayjs(submittedKeyword.current.endDate).isValid() && { endDate: submittedKeyword.current.endDate }),
                    // 검색어
                    ...(submittedKeyword.current.keyword && { keyword: submittedKeyword.current.keyword }),
                },
            });
            return returnData.data.data.techDocDetailList;
        },
    });

    // 변환된 데이터: select 기능을 useMemo로 대체
    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any) => ({
            id: item.rowNum,
            docSeq: item.docSeq,
            docNum: item.docNum,
            typeSeq: item.typeSeq,
            typeName: item.typeName,
            subTypeName: item.subTypeName,
            specNum: item.specNum,
            version: item.version,
            title: item.title,
            source: item.source,
            publishedAt: item.publishedAt,
            createdDate: item.createdDate,
        }));
    }, [rawData]);

    // 검색 기능 추가
    const onSubmit = async (data: FormData) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };

        submittedKeyword.current = { ...formattedData };

        const keywordQuery = submittedKeyword.current.keyword ? `&keyword=${encodeURIComponent(submittedKeyword.current.keyword)}` : '';
        const endDateQuery = submittedKeyword.current.endDate ? `&endDate=${encodeURIComponent(submittedKeyword.current.endDate)}` : '';
        const startDateQuery = submittedKeyword.current.startDate ? `&startDate=${encodeURIComponent(submittedKeyword.current.startDate)}` : '';
        const versionQuery = submittedKeyword.current.version ? `&version=${encodeURIComponent(submittedKeyword.current.version)}` : '';
        const specNumQuery = submittedKeyword.current.specNum ? `&specNum=${encodeURIComponent(submittedKeyword.current.specNum)}` : '';
        const docNumQuery = submittedKeyword.current.docNum ? `&docNum=${encodeURIComponent(submittedKeyword.current.docNum)}` : '';
        const fileTypeQuery = submittedKeyword.current.fileType ? `&fileType=${encodeURIComponent(submittedKeyword.current.fileType)}` : '';
        const groupSeqQuery = submittedKeyword.current.groupSeq ? `&groupSeq=${encodeURIComponent(submittedKeyword.current.groupSeq)}` : '';
        const typeSeqQuery = submittedKeyword.current.typeSeq ? `&typeSeq=${encodeURIComponent(submittedKeyword.current.typeSeq)}` : '';

        const newUrl = `${path}?page=1${keywordQuery}${endDateQuery}${startDateQuery}${versionQuery}${specNumQuery}${docNumQuery}${fileTypeQuery}${groupSeqQuery}${typeSeqQuery}`;
        router.push(newUrl);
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
            <Title>3GPP 기술문서</Title>
            <SearchSection onSubmit={onSubmit} {...submittedKeyword.current} />
            <TableSection totalCount={rawData?.totalElements} listData={transformedData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={rawData?.totalPages} />
        </>
    );
};

export default TechDocument;
