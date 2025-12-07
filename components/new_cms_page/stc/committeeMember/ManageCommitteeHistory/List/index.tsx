'use client';
import Title from '@/components/ui/new-cms/Title';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import TableSection from './TableSection';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import axios from '@/lib/axios';
import { useState } from 'react';
import LoadingDialog from '@/components/common/form/Loading';

interface TableDataType {
    totalCount: number
}

export default function ManageCommitteeHistoryList() {
    const pageSize = 10;
    const TITLE = `위원회 조직 이력 관리`;

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 0,
    })

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const commitCode = searchParams.get('commitCode') || '';
    const korName = searchParams.get('korName') || '';
    const engName = searchParams.get('engName') || '';
    const activeSdate = searchParams.get('activeSdate') || '';
    const activeEdate = searchParams.get('activeEdate') || '';

    const queryClient = useQueryClient();

    const {
        data: committeeSearchList,
        isLoading,
    } = useQuery({
        queryKey: ['committee', 'search', 'list', currentPage, commitCode, korName, engName, activeSdate, activeEdate],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/search/list`;
            const requestBody = {
                commitCode: commitCode || undefined,
                korName: korName || undefined,
                engName: engName || undefined,
                activeSdate: activeSdate || undefined,
                activeEdate: activeEdate || undefined,
                damdangName: undefined,
                activeSection: 'Y',
                iprSection: 'Y',
                korActfield: undefined,
                sortKey: 'commit_code',
                sortWay: 'ASC',
                currentPage,
                pageSize,
                endRow: currentPage * pageSize,
            };

            // undefined 값 제거
            Object.keys(requestBody).forEach(key => {
                if (requestBody[key as keyof typeof requestBody] === undefined) {
                    delete requestBody[key as keyof typeof requestBody];
                }
            });

            const response = await axios.post(apiUrl, requestBody);

            // 응답 데이터 구조에 따라 조정 필요
            const totalCount = response.data?.body?.totalCnt || response.data?.body?.totalCount || response.data?.totalCount || 0;

            setTableData({
                totalCount
            })

            return response.data;
        },
        select: (data) => {
            const list = data?.body?.list || data?.body || data?.list || [];
            return list.map((item: any, index: number) => ({
                ...item,
                id: item.pk || item.id || index
            }));
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async ({ commitCode, delName }: { commitCode: string; delName: string }) => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/search/delete`;
            const response = await axios.post(apiUrl, {
                commitCode,
                delName,
            });
            return response.data;
        },
        onSuccess: () => {
            // 목록 새로고침
            queryClient.invalidateQueries({
                queryKey: ['committee', 'search', 'list']
            });
            alert('위원회가 삭제되었습니다.');
        },
        onError: (error) => {
            console.error('삭제 실패:', error);
            alert('삭제 중 오류가 발생했습니다.');
        },
    });

    const handleDelete = (commitCode: string, korName?: string) => {
        const confirmMessage = korName
            ? `"${korName}" 위원회를 삭제하시겠습니까?`
            : '위원회를 삭제하시겠습니까?';

        if (window.confirm(confirmMessage)) {
            // delName은 삭제하는 사람의 이름인데, 일단 빈 값이나 기본값 사용
            // 실제로는 사용자 정보에서 가져와야 할 수 있음
            const delName = prompt('삭제자 이름을 입력하세요:') || '';
            if (delName) {
                deleteMutation.mutate({ commitCode, delName });
            }
        }
    };

    if (isLoading || deleteMutation.isPending) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection
                totalCount={tableData.totalCount}
                data={committeeSearchList ?? []}
                onDelete={handleDelete}
            />
        </PageContentInnerContainer>
    );
}
