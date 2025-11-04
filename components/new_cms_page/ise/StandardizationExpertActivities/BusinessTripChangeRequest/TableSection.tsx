'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import type { TripChangeApplicationInfo } from '../api/expertActivities';

interface Props {
    data: TripChangeApplicationInfo[];
    totalCount: number;
    isLoading: boolean;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'seq', label: 'No', width: 'w-[60px]' },
    { key: 'dmdReshNm', label: '수요조사명', width: 'flex-[1_0_0]' },
    { key: 'tripPeriod', label: '출장 기간', width: 'flex-[1_0_0]' },
    { key: 'meetingPeriod', label: '회의 기간', width: 'flex-[1_0_0]' },
    { key: 'metgNm', label: '회의명', width: 'flex-[1_0_0]' },
    { key: 'metgPlac', label: '회의장소', width: 'flex-[1_0_0]' },
    { key: 'nm', label: '전문가', width: 'flex-[1_0_0]' },
    { key: 'schdStu', label: '상태', width: 'flex-[1_0_0]' },
    { key: 'regDd', label: '등록일', width: 'flex-[1_0_0]' },
];

const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '-').replace('.', '');
};

const formatDateRange = (startDate?: string, endDate?: string) => {
    if (!startDate || !endDate) return '-';
    return `${formatDate(startDate)} ~ ${formatDate(endDate)}`;
};

const getStatusText = (status: string) => {
    switch (status) {
        case '01':
            return '대기';
        case '02':
            return '승인';
        case '03':
            return '반려';
        default:
            return status;
    }
};

const TableSection = ({ data, totalCount, isLoading, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = data.map((item) => item.seq.toString());

    useEffect(() => {
        setIsAllSelected(allRowIds.length > 0 && allRowIds.every(id => selectedRows.includes(id)));
    }, [selectedRows, allRowIds]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
        } else {
            setSelectedRows(allRowIds);
        }
    };

    const transformedData = data.map((item) => ({
        ...item,
        id: item.seq.toString(),
        tripPeriod: formatDateRange(item.perdDd1, item.perdDd2),
        meetingPeriod: formatDateRange(item.metgPerdDd1, item.metgPerdDd2),
        schdStu: getStatusText(item.schdStu),
        regDd: formatDate(item.regDd),
    }));

    if (isLoading) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-center justify-center py-10">
                    <p className="text-[#6D7882]">로딩 중...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold">
                        엑셀 저장
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                    </TableHeaderCell>
                                );
                            }
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {transformedData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-10 text-center text-[#6D7882]">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        transformedData.map((item) => (
                            <TableRowCell
                                key={item.id}
                                data={item}
                                columns={columns}
                                isSelected={selectedRows.includes(item.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_CHANGE_REQUEST}/${item.seq}`}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
