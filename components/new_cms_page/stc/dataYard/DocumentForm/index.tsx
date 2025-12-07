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
    const [appliedSearchParamsState, setAppliedSearchParamsState] = useState<SearchParamsState>()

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
        if (searchState.cate === '선택' || !searchState.searchValue.trim()) {
            setAppliedSearchParamsState(undefined);
            router.push(`/apps/STC/dataYard/documentForm?page=1`);
        } else {
            const newSearchParams = {
                search: searchState.cate === '제목' ? 10 : 20,
                data: searchState.searchValue.trim()
            };
            setAppliedSearchParamsState(newSearchParams);
            router.push(`/apps/STC/dataYard/documentForm?page=1`);
        }
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/dataYard/documentForm?page=${pageNumber}`);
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
        router.push(`/apps/STC/dataYard/documentForm/modify?idx=${idx}`);
    }

    async function handleFileDownload(item: any) {
        if (!item.fileName && !item.file_name && !item.attatchFileName && !item.attatch_file_name) {
            return;
        }

        try {
            const fileName = item.fileName || item.file_name || item.attatchFileName || item.attatch_file_name;
            const filePath = item.filePath || item.file_path || item.attatchFilePath || item.attatch_file_path;
            const idx = item.idx || item.pk;

            console.log('파일 다운로드 시도:', { filePath, fileName, idx, item });

            // filePath가 있으면 /api/v1/stc/cms/common/download API 사용
            if (filePath && fileName) {
                const downloadUrl = `/api/v1/stc/cms/common/download`;
                const response = await axios.post(downloadUrl, null, {
                    params: {
                        path: filePath,
                        filename: fileName
                    },
                    responseType: 'blob',
                    headers: {
                        'Accept': 'application/octet-stream'
                    }
                });

                // Content-Disposition 헤더에서 파일명 추출 시도
                let downloadFileName = fileName || 'download';
                const contentDisposition = response.headers['content-disposition'];
                if (contentDisposition) {
                    const filenameMatch = contentDisposition.match(/filename\*=UTF-8''(.+)|filename="?(.+?)"?$/);
                    if (filenameMatch) {
                        downloadFileName = decodeURIComponent(filenameMatch[1] || filenameMatch[2]);
                    }
                }

                // Blob 생성 및 다운로드
                const blob = new Blob([response.data]);
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = downloadFileName;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            } else if (idx) {
                // filePath가 없으면 상세 조회를 통해 파일 경로 정보 가져오기
                try {
                    const detailApiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/dtl`;
                    const detailResponse = await axios.post(detailApiUrl, { idx });
                    const detailData = detailResponse.data.body;

                    const detailFilePath = detailData.filePath || detailData.file_path || detailData.attatchFilePath || detailData.attatch_file_path;
                    const detailFileName = detailData.fileName || detailData.file_name || detailData.attatchFileName || detailData.attatch_file_name || fileName;

                    if (detailFilePath && detailFileName) {
                        const downloadUrl = `/api/v1/stc/cms/common/download`;
                        const response = await axios.post(downloadUrl, null, {
                            params: {
                                path: detailFilePath,
                                filename: detailFileName
                            },
                            responseType: 'blob',
                            headers: {
                                'Accept': 'application/octet-stream'
                            }
                        });

                        // Content-Disposition 헤더에서 파일명 추출 시도
                        let downloadFileName = detailFileName || 'download';
                        const contentDisposition = response.headers['content-disposition'];
                        if (contentDisposition) {
                            const filenameMatch = contentDisposition.match(/filename\*=UTF-8''(.+)|filename="?(.+?)"?$/);
                            if (filenameMatch) {
                                downloadFileName = decodeURIComponent(filenameMatch[1] || filenameMatch[2]);
                            }
                        }

                        // Blob 생성 및 다운로드
                        const blob = new Blob([response.data]);
                        const url = window.URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = downloadFileName;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        window.URL.revokeObjectURL(url);
                    } else {
                        alert('파일 경로 정보를 가져올 수 없습니다.');
                    }
                } catch (detailError: any) {
                    console.error('상세 조회 실패:', detailError);
                    alert('파일 정보를 가져오는 중 오류가 발생했습니다.');
                }
            } else {
                alert('파일 경로 또는 파일명 정보가 없습니다.');
            }
        } catch (error: any) {
            console.error('파일 다운로드 실패:', error);
            const errorMessage = error.response?.data?.message || error.message || '파일 다운로드에 실패했습니다.';
            alert(`파일 다운로드에 실패했습니다.\n${errorMessage}`);
        }
    }

    const {
        data: relateFormList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['relate-form', 'list', currentPage, appliedSearchParamsState],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/list`;
            const requestBody: any = {
                pageSize,
                currentPage,
            };

            // 검색 조건이 있으면 추가
            if (appliedSearchParamsState?.search && appliedSearchParamsState?.data) {
                requestBody.search = appliedSearchParamsState.search;
                requestBody.data = appliedSearchParamsState.data;
            }

            const response = await axios.post(apiUrl, requestBody);


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.list.map((item,) => {
            const fileName = item.fileName || item.file_name || item.attatchFileName || item.attatch_file_name;
            const filePath = item.filePath || item.file_path || item.attatchFilePath || item.attatch_file_path;

            return {
                ...item,
                peCode: item.peCode || item.writerId || item.writer_id || item.authorId || item.author_id,
                name: item.name || item.writerName || item.writer_name || item.authorName || item.author_name,
                fileName: fileName,
                filePath: filePath,
                fileDownload: fileName ? {
                    file: {
                        url: item.fileUrl || item.file_url || item.attatchFileUrl || item.attatch_file_url || `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/download/${item.idx || item.pk}`,
                        name: fileName
                    },
                    fileName: fileName,
                    onClick: () => handleFileDownload({ ...item, fileName, filePath })
                } : null,
                manage: { onClickDeleteButton: () => onClickDeleteButton(item), onClickModifyButton: () => onClickModifyButton(item.idx) },
                id: item.pk
            };
        }),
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
