'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import MemberApprovalInfoModal from '@/components/new_cms/stc/modal/MemberApprovalInfoModal';
import { mutationOptions, useMutation, useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    cate: string;
    searchValue: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `위원 신청 목록`;

const MemberApplicationList = () => {
    const pageSize = 10;

    const [isModalOpen, onOpenModal] = useState(false);
    const [peCode, setPeCode] = useState();
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })


    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/memberApproval/memberApplicationList?page=${pageNumber}`);
    };

    const { mutateAsync: updateState } = useMutation({
        mutationFn: async (data: {
            pk: string,
            yn: 'Y' | 'N' | 'D'
        }) => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/committee-approval/save`;
            const response = await axios.post(apiUrl, data)
            return response.data;

        }
    })


    async function updateStateClick(pk: string, yn: 'Y' | 'N' | 'D') {
        let state = yn === 'Y' ? '승인' : yn === 'N' ? '거부' : '삭제'

        const confirm = window.confirm(`${state}하시겠습니까?`)
        if (!confirm) return;

        try {
            await updateState({
                pk,
                yn
            })

            await refetch();

            alert(`${state}되었습니다.`)
        } catch (error) {
            alert(`${state}에 실패했했습니다.`)
        }
    }

    const {
        data: committeeApprovalList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['committee', 'committee-approval', 'list', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/committee-approval/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.map((item,) => ({
            ...item,
            event: {
                text: item.korName,
                onClick: () => {
                    onOpenModal(true)
                    setPeCode(item.peCode)
                },
                className: 'font-normal'
            },
            isProcessed: {
                onReject: () => updateStateClick(item.pk, 'N'),
                onDelete: () => updateStateClick(item.pk, 'D'),
                onApprove: () => updateStateClick(item.pk, 'Y'),
            },
            id: item.pk
        })),
    });


    const ids = (committeeApprovalList ?? []).map((item) => item.pk);


    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <>
            <Title>{TITLE}</Title>
            <TableSection
                mockData={committeeApprovalList ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                ids={ids}
                totalCount={Math.ceil(tableData.totalCount / pageSize) ?? 1}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
            {isModalOpen && peCode && <MemberApprovalInfoModal peCode={peCode} onClose={() => onOpenModal(false)} />}
        </>
    );
};

export default MemberApplicationList;
