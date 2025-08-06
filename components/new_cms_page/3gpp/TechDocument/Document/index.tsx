'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useRef, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

dayjs.extend(utc);

export interface SearchType {
    category: string;
    workingGroup: string;
    classification: string;
    searchValue: string;
}

export type FormData = {
    documentNumber: string;
    standardNumber: string;
    standardVersion: string;
    startDate: Date | null;
    endDate: Date | null;
    searchValue: string;
    category: string | null;
    workingGroup: string | null;
    classification: string | null;
};
const TechDocument = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        category: '',
        workingGroup: '',
        classification: '',
        searchValue: '',
    });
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
                    ...(searchState.searchValue && { keyword: searchState.searchValue }),

                    //TODO: 추후 parameter 값 변경 가능성있음
                    // 문서번호
                    ...(submittedKeyword.current.documentNumber && { docNum: submittedKeyword.current.documentNumber }),
                    // 규격번호
                    ...(submittedKeyword.current.standardNumber && { groupSeq: submittedKeyword.current.standardNumber }),
                    // 규격버전
                    ...(submittedKeyword.current.standardVersion && { version: submittedKeyword.current.standardVersion }),
                    // 문헌유형
                    ...(submittedKeyword.current.category && { title: submittedKeyword.current.category }),
                    // 담당그룹
                    ...(submittedKeyword.current.workingGroup && { workItem: submittedKeyword.current.workingGroup }),
                    // 파일형태
                    ...(submittedKeyword.current.classification && { classification: submittedKeyword.current.classification }),
                    // 등록일
                    ...(submittedKeyword.current.startDate && dayjs(submittedKeyword.current.startDate).isValid() && { startPublishedAt: submittedKeyword.current.startDate }),
                    ...(submittedKeyword.current.endDate && dayjs(submittedKeyword.current.endDate).isValid() && { endPublishedAt: submittedKeyword.current.endDate }),

                    // 검색어
                    ...(submittedKeyword.current.searchValue && { title: submittedKeyword.current.searchValue }),
                },
            });
            return returnData.data.data.techDocDetailList;
        },
    });

    // 변환된 데이터: select 기능을 useMemo로 대체
    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any, index: number) => ({
            ...item,
            id: rawData.totalElements - (currentPage - 1) * pageSize - index,
            docSeq: item.docSeq,
            registerDate: dayjs(item.createdDate).format('YYYY-MM-DD'),

            documentNumber: item.docNum,
            techDocumentCode: item.typeName,
            techDocumentDetailCode: item.subTypeName,
            techDocumentNumber: item.docNum,
            techDocumentVersion: item.version,
            author: item.source,
            publishDate: dayjs(item.publishedAt).format('YYYY-MM-DD'),
        }));
    }, [currentPage, rawData]);

    // 검색 기능 추가
    const onSubmit = async (data: FormData) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };

        // @ts-ignore
        submittedKeyword.current = { ...formattedData };
        console.log('제출된 검색 조건:', formattedData);
        // API 호출 등 처리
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
            <Title>3GPP 기술문서</Title>
            <SearchSection onSubmit={onSubmit} {...submittedKeyword.current} />
            <TableSection totalCount={rawData.totalElements} listData={transformedData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(rawData.totalElements / pageSize)} />
        </>
    );
};

export default TechDocument;
