import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const baseMockData = {
    id: '0',
    userId: '아이디',
    userName: '이름',
    role: '권한',
    registerDate: 'YYYY-MM-DD',
};

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'userId', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'userName', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'role', label: '권한', width: 'flex-[1_0_0]' },
    { key: 'registerDate', label: '등록일', width: 'flex-[1_0_0]' },
];

interface Props {
    totalCount: number;
}

const TableSection = ({ totalCount }: Props) => {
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
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
