'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { useMutation, useQuery } from '@tanstack/react-query';

export interface SearchType {
    cate: string;
    searchValue: string;
}

export interface SearchParamsState {
    // 10:제목,20:작성자
    search?: 10 | 20
    data: string
}


interface TableDataType {
    totalCount: number
}

const TITLE = `관련문서양식`;

const DocumentForm = () => {
    let pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    });

    const [searchParamsState, setSearchParamsState] = useState<SearchParamsState>()

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const { mutateAsync: deleteDocumentForm } = useMutation({
        mutationFn: async (data: any) => {
            const formData = new FormData();
            formData.append('relateFormDtl', JSON.stringify({
                ...data,
                actMode: 'delete'
            }));

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/save`;
            const response = await axios.post(apiUrl, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            return response.data;
        }
    });


    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/dataYard/documentForm?page=${pageNumber}`);
    };

    async function onClickDeleteButton(data: any) {
        if (window.confirm('삭제 하시겠습니까?')) {
            //TODO: 삭제 이벤트 추가
            try {
                const response = await deleteDocumentForm({
                    ...data,
                    actMode: 'delete'
                })
                await refetch();
                alert(response.header.message);
            } catch (error) {
                alert('삭제에 실패했습니다.')
            }
        }
    }

    function onClickModifyButton(idx: string) {
        router.push(`/stc/dataYard/documentForm/modify?idx=${idx}`);
    }

    const {
        data: relateFormList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['relate-form', 'list', currentPage, { searchParamsState }],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                ...searchParamsState
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.list.map((item,) => ({
            ...item,
            manage: { onClickDeleteButton: () => onClickDeleteButton(item), onClickModifyButton: () => onClickModifyButton(item.idx) },
            id: item.pk
        })),
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={relateFormList ?? []} totalCount={tableData.totalCount} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={Math.ceil(tableData.totalCount / pageSize)} />
        </>
    );
};

export default DocumentForm;
