import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISO } from '@/constants/routes';
import { AffiliationChangeRequestItem } from './api';

interface Props {
    totalCount: number;
    data: AffiliationChangeRequestItem[];
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[180px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'loginId', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'repEmail', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'departmentKor', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'jobPosition', label: '직급', width: 'flex-[1_0_0]' },
    { key: 'regDate', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'statusText', label: '처리상태', width: 'flex-[1_0_0]' },
];

// 상태 코드를 텍스트로 변환
const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
        '0': '승인대기',
        '1': '승인',
        '2': '미승인',
        '3': '반려',
        '4': '탈퇴',
        '5': '정지',
    };
    return statusMap[status] || status;
};

// 날짜 포맷 변환 (ISO 8601 -> YYYY-MM-DD)
const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    try {
        const date = new Date(dateString);
        return date.toISOString().split('T')[0];
    } catch {
        return dateString;
    }
};

const TableSection = ({ totalCount, data }: Props) => {
    // 테이블 표시용 데이터 변환
    const tableData = data.map((item, index) => ({
        ...item,
        id: item.loginId || `${item.name}-${index}`,
        no: index + 1,
        statusText: getStatusText(item.status),
        regDate: formatDate(item.regDate),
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
                    {tableData.length > 0 ? (
                        tableData.map((item, index) => (
                            <TableRowCell
                                key={index}
                                data={item}
                                columns={columns}
                                redirectUrl={`${ISO.AFFILIATION_CHANGE_REQUEST}/${item.loginId}?status=${item.status}&userId=${item.loginId}`}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="py-8 text-center text-gray-500">
                                조회된 데이터가 없습니다.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
