import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import type { AdminInfo } from '../api/member';

interface Props {
    admins: AdminInfo[];
    isLoading: boolean;
    totalCount: number;
    currentPage: number;
    pageSize: number;
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'loginId', label: '로그인 ID', width: 'flex-[1_0_0]' },
    { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
    { key: 'department', label: '부서', width: 'flex-[1_0_0]' },
    { key: 'role', label: '역할', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ admins, isLoading, totalCount, currentPage, pageSize }: Props) => {
    if (isLoading) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-center justify-center py-10">
                    <p>로딩 중...</p>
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
                    {admins.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-10 text-center">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        admins.map((admin, index) => {
                            // 전화번호 조합
                            const phoneNumber = admin.telephoneHead && admin.telephoneMid && admin.telephoneTail
                                ? `${admin.telephoneHead}-${admin.telephoneMid}-${admin.telephoneTail}`
                                : '-';

                            // 등록일 포맷팅
                            const formattedDate = admin.createdDate
                                ? new Date(admin.createdDate).toLocaleDateString('ko-KR', {
                                    year: 'numeric',
                                    month: '2-digit',
                                    day: '2-digit',
                                }).replace(/\. /g, '-').replace('.', '')
                                : '-';

                            return (
                                <tr key={`${admin.loginId}-${admin.authId}-${index}`} className="text-center">
                                    <TableRowCellDetail width={columns[0].width}>
                                        {(currentPage - 1) * pageSize + index + 1}
                                    </TableRowCellDetail>
                                    <TableRowCellDetail width={columns[1].width}>{admin.name || '-'}</TableRowCellDetail>
                                    <TableRowCellDetail width={columns[2].width}>{admin.loginId || '-'}</TableRowCellDetail>
                                    <TableRowCellDetail width={columns[3].width}>{phoneNumber}</TableRowCellDetail>
                                    <TableRowCellDetail width={columns[4].width}>{admin.department || '-'}</TableRowCellDetail>
                                    <TableRowCellDetail width={columns[5].width}>{admin.authName || '-'}</TableRowCellDetail>
                                    <TableRowCellDetail width={columns[6].width}>{formattedDate}</TableRowCellDetail>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
