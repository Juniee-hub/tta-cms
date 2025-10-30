import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const baseMockData = {
    id: '00',
    state: '활성화',
    name: '이름',
    phone: '연락처',
    role: '최고 관리자',
    createdAt: 'YYYY-MM-DD HH:MM:SS',
};

const TYPE_MOCK_DATA = ['전문가', '준명장', '-', '-', '-', '-', '-', '준명장', '준명장', '준명장'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    type: TYPE_MOCK_DATA[i],
    id: `00${i}`,
}));

interface Props {
    totalCount: number;
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
    { key: 'role', label: '역할', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
];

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
