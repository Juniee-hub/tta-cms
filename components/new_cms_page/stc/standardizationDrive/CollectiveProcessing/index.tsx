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
import { ChoanUpdateStatusCode, usePrepareDraftChoanUpdateMutate } from '../useStandardQueries';

export interface SearchType {
    cate: string;
    searchValue: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `의견수렴처리`;

const CollectiveProcessing = () => {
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
            let search: string = "10: 제안번호, 20: 표준종류, 30: 제안표준명, 40: 관련 표준화위원회, 50: 제안자명, 60: 처리단계";
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                const searchIndex = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate);
                if (searchIndex > 0) {
                    search = (searchIndex * 10).toString();
                }
            }

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/collect-feedback/list/excel`,
                {
                    pageSize,
                    currentPage,
                    search,
                    data: searchState.searchValue || "",
                    by: "desc,desc,desc,desc,desc,desc,desc",
                    order: "m.propose_no,y.std_section,m.propose_name,m.entry_date,m.commit_code_sub,m.entry_name,di.dealing_name"
                },
                {
                    responseType: 'blob',
                }
            );

            // Content-Disposition 헤더에서 파일명 추출
            const contentDisposition = response.headers['content-disposition'];
            let fileName = `의견수렴처리_${new Date().toISOString().split('T')[0]}.xlsx`;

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

    const { mutate: updateChoanStatus } = usePrepareDraftChoanUpdateMutate();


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
        router.push(`/apps/STC/standardizationDrive/collectiveProcessing?page=${pageNumber}`);
    };

    const {
        data: standardCollectFeedbackApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'collect-feedback', 'list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/collect-feedback/list`;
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
            id: item.rn.toString()
        })),
    });

    const handleUpdateChoanStatus = (code: ChoanUpdateStatusCode) => {
        const list = standardCollectFeedbackApiResponse.filter((item) => selectedRows.includes(item.id));
        updateChoanStatus({
            list: list.map((item) => ({
                taskNo: item.taskNo,
                choanNo: item.choanNo,
                choanDealingCode: code
            }))
        }, {
            onSuccess: () => {
                refetch();
            }
        })
    }


    const ids = (standardCollectFeedbackApiResponse ?? []).map((item) => item.pk);

    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardCollectFeedbackApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onDownloadExcel={downloadExcel}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
                selectedRows={selectedRows}
                ids={ids}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                handleUpdateChoanStatus={handleUpdateChoanStatus}
            />
        </>
    );
};

export default CollectiveProcessing;
