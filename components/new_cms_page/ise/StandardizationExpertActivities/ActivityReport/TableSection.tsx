'use client';

import { useRouter } from 'next/navigation';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import { useDownExcelExpertActResultReportList as useDownExcelActResultReportList } from '../hooks';
import type { ActResultReportInfo } from '../api/expertActivities';
import type { SearchType, DropdownStateType } from '.';

interface Props {
    data: ActResultReportInfo[];
    totalCount: number;
    isLoading: boolean;
    searchState: SearchType;
    dropdownState: DropdownStateType;
}

const columns = [
    { key: 'stndMetgEntReltRptSeq', label: 'No', width: 'w-[60px]' },
    { key: 'dmdReshNm', label: '수요조사명', width: 'flex-[1_0_0]' },
    { key: 'tripPeriod', label: '출장 기간', width: 'flex-[1_0_0]' },
    { key: 'meetingPeriod', label: '회의 기간', width: 'flex-[1_0_0]' },
    { key: 'metgNm', label: '회의명', width: 'flex-[1_0_0]' },
    { key: 'metgPlac', label: '회의장소', width: 'flex-[1_0_0]' },
    { key: 'nm', label: '전문가', width: 'flex-[1_0_0]' },
    { key: 'stu', label: '상태', width: 'flex-[1_0_0]' },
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

const TableSection = ({ data, totalCount, isLoading, searchState, dropdownState }: Props) => {
    const router = useRouter();
    const downExcelMutation = useDownExcelActResultReportList();

    const transformedData = data.map((item) => ({
        ...item,
        id: item.stndMetgEntReltRptSeq.toString(),
        tripPeriod: formatDateRange(item.perdDd1, item.perdDd2),
        meetingPeriod: formatDateRange(item.metgPerdDd1, item.metgPerdDd2),
        stu: getStatusText(item.stu),
        regDd: formatDate(item.regDd),
    }));

    const handleExcelDownload = () => {
        downExcelMutation.mutate({
            dmdReshNm: searchState.dmdReshNm || undefined,
            metgNm: searchState.metgNm || undefined,
            metgPlac: searchState.metgPlac || undefined,
            nm: searchState.nm || undefined,
            sortField: dropdownState.sortField,
            sortDirection: dropdownState.sortDirection,
        });
    };

    const handleRowClick = (seq: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_REPORT}/${seq}`);
    };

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
                    <Button 
                        leftIcon={<NewCmsIconExcel />} 
                        width="w-[133px]" 
                        fontWeight="bold"
                        onClick={handleExcelDownload}
                        disabled={downExcelMutation.isPending}
                    >
                        {downExcelMutation.isPending ? '다운로드 중...' : '엑셀 저장'}
                    </Button>
                </div>
            </div>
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
                                onClick={() => handleRowClick(item.stndMetgEntReltRptSeq)}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
