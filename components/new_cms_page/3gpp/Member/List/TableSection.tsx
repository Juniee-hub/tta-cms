import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const baseData = {
    id: '000',
    peCode: '00000',
    adminId: '아이디명',
    name: '이름',
    email: '이메일',
    comCode: '0000',
    affiliation: '소속명',
    department: '부서명',
    position: '직위명',
    lastLoginDate: 'YYYY-MM-DD \n HH:MM:SS',
    historyCheck: 'YYYY-MM-DD \n HH:MM:SS',
    BusinessRegistrationNumber: '000-00-00000',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseData,
    id: '0' + i,
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'peCode', label: 'PE_CODE', width: 'w-[100px]' },
    { key: 'adminId', label: '아이디', width: 'w-[120px]' },
    { key: 'name', label: '이름', width: 'w-[90px]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'comCode', label: 'COM_CODE', width: 'w-[100px]' },
    { key: 'affiliation', label: '소속명', width: 'w-[120px]' },
    { key: 'department', label: '부서명', width: 'w-[120px]' },
    { key: 'position', label: '직위명', width: 'w-[100px]' },
    { key: 'lastLoginDate', label: '최근 접속일', width: 'flex-[1_0_0]' },
    { key: 'historyCheck', label: '이력조회', width: 'flex-[1_0_0]' },
    { key: 'BusinessRegistrationNumber', label: '사업자등록번호', width: 'flex-[1_0_0]' },
];

interface Props {
    totalCount: number;
}

const TableSection = ({ totalCount }: Props) => {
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
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
