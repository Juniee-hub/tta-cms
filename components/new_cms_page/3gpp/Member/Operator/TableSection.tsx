import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { THREE_GPP } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        type: '관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용중',
    },
    {
        id: '01',
        type: '관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용중',
    },
    {
        id: '02',
        type: '관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용중',
    },
    {
        id: '03',
        type: '관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용중',
    },
    {
        id: '04',
        type: '관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용중',
    },
    {
        id: '05',
        type: '슈퍼 관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용안함',
    },
    {
        id: '06',
        type: '슈퍼 관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용안함',
    },
    {
        id: '07',
        type: '슈퍼 관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용안함',
    },
    {
        id: '08',
        type: '슈퍼 관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용안함',
    },
    {
        id: '09',
        type: '슈퍼 관리자',
        adminId: '아이디명',
        name: '이름',
        phone: '010-1234-5678',
        email: '이메일',
        state: '사용안함',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'type', label: '유형', width: 'w-[200px]' },
    { key: 'adminId', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'w-[180px]' },
    { key: 'phone', label: '연락처', width: 'w-[240px]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'w-[180px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount }: Props) => {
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
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                            redirectUrl={`${THREE_GPP.MEMBER.OPERATOR}/${data.id}?type=${data.type}&state=${data.state}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
