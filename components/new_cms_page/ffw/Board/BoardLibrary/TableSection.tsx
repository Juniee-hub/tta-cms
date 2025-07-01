import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { FFW } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '01',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '02',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '03',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '04',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '05',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '06',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '07',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '08',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
    {
        id: '09',
        title: '제목이 노출되는 부분입니다.',
        file: '파일',
        registerDate: '2025-03-01',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'file', label: '첨부파일', width: 'w-[120px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[260px]' },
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
                            redirectUrl={`${FFW.BOARD.LIBRARY}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
