'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection, { DROPDOWN_ITEMS } from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { usePrepareDraftChoanUpdateMutate } from '../useStandardQueries';

export interface SearchType {
    cate: string;
    searchValue: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `표준초안작성`;

const DraftingStandards = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();


    const { mutateAsync: downloadExcel } = useMutation({
        mutationFn: async () => {
            let search: string = "10: 과제번호, 20: 초안번호, 30: 과제구분, 40: 초안명, 50: 관련 표준화위원회, 60: 연락책임자, 70: 처리단계";
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                const searchIndex = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate);
                if (searchIndex > 0) {
                    search = (searchIndex * 10).toString();
                }
            }

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/list/excel`,
                {
                    pageSize,
                    currentPage,
                    search,
                    data: searchState.searchValue || ""
                },
                {
                    responseType: 'blob',
                }
            );

            // Content-Disposition 헤더에서 파일명 추출
            const contentDisposition = response.headers['content-disposition'];
            let fileName = `표준초안작성_${new Date().toISOString().split('T')[0]}.xlsx`;

            if (contentDisposition) {
                // filename*=UTF-8'' 형식 처리
                if (contentDisposition.includes("filename*=UTF-8''")) {
                    fileName = contentDisposition
                        .split("filename*=UTF-8''")[1]
                        .replace(/"/g, '');
                }
                // filename= 형식 처리
                else {
                    const matches = /filename=([^;]+)/.exec(contentDisposition);
                    if (matches?.[1]) {
                        fileName = matches[1].replace(/"/g, '');
                    }
                }
                // URL 디코딩
                fileName = decodeURIComponent(fileName);
            }

            // Blob 생성 및 다운로드
            const blob = new Blob([response.data], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            });

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            return response.data;
        },
        onError: (error) => {
            console.error('엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        }
    })

    const { mutateAsync: updateChoanStatus } = usePrepareDraftChoanUpdateMutate();


    const onDownloadExcel = async () => {
        try {
            await downloadExcel();
        } catch (error) {
            console.error('엑셀 다운로드 오류:', error);
        }
    }

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/standardizationDrive/draftingStandards?page=${pageNumber}`);
    };

    const {
        data: standardPrepareDraftApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'prepare-draft', 'list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.list.map((item) => ({
            ...item,
            id: item.rn.toString(),
        })),
    });


    // 운영위심의
    const onConsiderDraft = async () => {
        const mockData = standardPrepareDraftApiResponse ?? [];
        const list = mockData.filter((item) => selectedRows.includes(item.id)).map((item) => ({
            "taskNo": item.taskNo,
            "choanNo": item.choanNo,
            "choanDealingCode": "94" //고정값으로 해주세요..
        }));

        try {
            await updateChoanStatus({ list });
            refetch();
            alert('운영위심의 처리되었습니다.');
        } catch (error) {
            console.log(error);
        }
    }


    // 초안작성완료
    const onCompleteDraft = async () => {
        const mockData = standardPrepareDraftApiResponse ?? [];
        const list = mockData.filter((item) => selectedRows.includes(item.id)).map((item) => ({
            "taskNo": item.taskNo,
            "choanNo": item.choanNo,
            "choanDealingCode": "23" //고정값으로 해주세요..
        }));

        try {
            await updateChoanStatus({ list });
            refetch();
            alert('초안작성완료 처리되었습니다.');
        } catch (error) {
            console.log(error);
        }
    }

    const ids = (standardPrepareDraftApiResponse ?? []).map((item) => item.id);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardPrepareDraftApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={() => onClickSelectAllButton(ids)}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onDownloadExcel={onDownloadExcel}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
                selectedRows={selectedRows}
                ids={ids}
                completeDraft={onCompleteDraft}
                considerDraft={onConsiderDraft}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
        </>
    );
};

export default DraftingStandards;
