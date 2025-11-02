import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { AdminItem } from './api/adminManagement';

const columns = [
    { key: 'rowNum', label: 'No', width: 'w-[100px]' },
    { key: 'loginId', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'department', label: '부서', width: 'flex-[1_0_0]' },
    { key: 'authNames', label: '권한', width: 'flex-[1_0_0]' },
    { key: 'createdDate', label: '등록일', width: 'flex-[1_0_0]' },
];

interface Props {
    adminList: AdminItem[];
    totalCount: number;
    isLoading?: boolean;
}

const TableSection = ({ adminList, totalCount, isLoading }: Props) => {
    // 날짜 포맷팅 함수
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toISOString().split('T')[0]; // YYYY-MM-DD 형식
    };

    // 테이블 데이터 포맷팅
    const formattedData = adminList.map((admin) => ({
        ...admin,
        createdDate: formatDate(admin.createdDate),
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <div className="flex items-center gap-3">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="h-32 text-center">
                                로딩 중...
                            </td>
                        </tr>
                    ) : formattedData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-32 text-center">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        formattedData.map((data) => (
                            <TableRowCell key={data.rowNum} data={data} columns={columns} isUnClickable />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
