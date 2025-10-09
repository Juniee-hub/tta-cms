'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Pagination from '@/components/new_cms/common/Pagination';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Empty } from 'antd';
import dayjs from 'dayjs';
import { useSearchParams } from 'next/navigation';
import React from 'react';

const mockData = [
    {
        id: '000',
        company: '‘회사명’',
        accountNumber: '0',
        representative: '홍길동',
        charge: '고길동',
        phone: '01012345678',
        participationClassification: '정회원',
        historyAdditionDate: '2024.03.21 18:24:29',
    },
];

const columns = [
    { key: 'id', label: '이력번호', width: 'w-[100px]' },
    { key: 'company', label: '회사', width: 'w-full' },
    { key: 'accountNumber', label: '구좌수', width: 'w-[100px]' },
    { key: 'representative', label: '대표자', width: 'w-[100px]' },
    { key: 'charge', label: '담당자', width: 'w-[140px]' },
    { key: 'phone', label: '전화번호', width: 'w-[140px]' },
    { key: 'participationClassification', label: '참가구분', width: 'w-[204px]' },
    { key: 'historyAdditionDate', label: '이력추가일자', width: 'w-[200px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    participantId: string | number;
}

export default function HistoryModal({ selectedRows, handleRowSelect, totalCount, currentPage, onPageChange, renderCount, participantId }: Props) {
    const searchParams = useSearchParams();
    const nowPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const blockSize = 10;

    const { data, isLoading } = useQuery({
        queryKey: ['history', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/${participantId}/history`);
            return data.result;
        },
        refetchOnWindowFocus: false,
        refetchOnMount: true,
        refetchOnReconnect: false,
        refetchInterval: false,
        select: (data) => {
            return data.histories.map((history) => {
                return {
                    id: history.id,
                    company: history.korName,
                    accountNumber: history.numOfShare,
                    representative: history.repName,
                    charge: history.contactName,
                    phone: history.contactTel,
                    participationClassification: history.participationType,
                    historyAdditionDate: dayjs(history.createdAt).format('YYYY.MM.DD HH:mm:ss'),
                };
            });
        },
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <div className=" border-t border-[#1e2124]">
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {(!data?.histories || data?.histories?.length === 0) && (
                        <tr>
                            <td colSpan={20}>
                                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                            </td>
                        </tr>
                    )}
                    {data?.histories?.map((data) => (
                        <TableRowCell key={data.id} data={data} isSelected={selectedRows.includes(data.id)} onSelect={(id: string | number) => handleRowSelect(id.toString())} columns={columns} />
                    ))}
                </tbody>
            </table>
            <div className="mt-[34px] flex items-center justify-center self-stretch">
                {data?.totalCount > 0 && <Pagination totalPage={data?.totalCount} currentPage={nowPage} onPageChange={onPageChange} renderCount={blockSize} />}
            </div>
        </div>
    );
}
