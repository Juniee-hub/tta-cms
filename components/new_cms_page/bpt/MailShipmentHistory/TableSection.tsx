import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '00',
        title: '‘메일 제목’',
        companyName: '한국정보통신기술협회',
        email: 'email@email.com',
        currentStatus: '성공',
        shipmentDay: 'YYYY-MM-DD',
    },
];

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    // { key: 'companyName', label: '회사명', width: 'w-[240px]' },
    { key: 'email', label: '이메일', width: 'w-[300px]' },
    { key: 'currentStatus', label: '현황', width: 'w-[140px]' },
    { key: 'shipmentDay', label: '발송일', width: 'w-[220px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    listData?: any[];
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column, idx) => (
                            <TableHeaderCell key={column.key + idx} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {listData.map((data, idx) => (
                        <TableRowCell
                            key={data.id + idx}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
