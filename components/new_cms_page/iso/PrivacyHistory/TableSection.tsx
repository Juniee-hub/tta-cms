import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const baseMockData = {
    id: '0',
    privacyId: '아이디',
    privacyName: '이름',
    userID: '아이디',
    userName: '이름',
    task: '수정',
    purpose: '회원정보 변경',
    ip: '00.00.00.00',
    checkDate: 'YYYY-MM-DD HH:MM:SS',
};

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'privacyId', label: '정보주체 ID', width: 'flex-[1_0_0]' },
    { key: 'privacyName', label: '정보주체 이름', width: 'flex-[1_0_0]' },
    { key: 'userID', label: '취급자 정보 ID', width: 'flex-[1_0_0]' },
    { key: 'userName', label: '취급자 정보 이름', width: 'flex-[1_0_0]' },
    { key: 'task', label: '수행업무', width: 'flex-[1_0_0]' },
    { key: 'purpose', label: '목적', width: 'flex-[1_0_0]' },
    { key: 'ip', label: '접속 IP', width: 'flex-[1_0_0]' },
    { key: 'checkDate', label: '확인일', width: 'w-[250px]' },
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
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
