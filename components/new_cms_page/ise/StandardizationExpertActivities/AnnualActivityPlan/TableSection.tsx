import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISE } from '@/constants/routes';
import type { AnnualActivityPlan } from '../api/additionalActivities';

interface Props {
    data: AnnualActivityPlan[];
    totalCount: number;
    isLoading: boolean;
    page: number;
    pageSize: number;
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'year', label: '년도', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
];

// 날짜 포맷팅 (ISO 8601 -> YYYY-MM-DD)
const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const TableSection = ({ data, totalCount, isLoading, page, pageSize }: Props) => {
    // 테이블 표시용 데이터 변환
    const tableData = data.map((item) => ({
        id: item.yyActPlanSeq.toString(),
        rowNumber: (item as unknown as { rowNum?: number }).rowNum ?? null,
        year: item.yy || '-',
        name: item.nm || '-',
        affiliation: item.unit || '-',
        createdAt: formatDate(item.regDd),
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-[#6D7882]">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-[#6D7882]">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((rowData, rowIndex) => (
                            <TableRowCell
                                key={rowData.id}
                                data={rowData}
                                columns={columns}
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}/${rowData.id}`}
                                customVariantHandler={(key) => {
                                    if (key === 'id') {
                                        const displayNumber =
                                            rowData.rowNumber !== null && rowData.rowNumber !== undefined
                                                ? rowData.rowNumber
                                                : page * pageSize + rowIndex + 1;
                                        return displayNumber;
                                    }
                                    return undefined;
                                }}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
