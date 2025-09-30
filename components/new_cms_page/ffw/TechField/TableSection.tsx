import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { usePathname } from 'next/navigation';

const baseMockData = {
    id: '00',
    category: '카테고리',
    content: '내용',
    file: '첨부파일.pdf',
    color: '#020F27',
    active: '활성',
};

const mockColor = ['#020F27', '#052561', '#083891', '#0B50D0', '#4C87F6', '#86AFF9', '#B1CEFB', '#D8E5FD', '#EEF2F7'];

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: index.toString().padStart(2, '0'),
    color: mockColor[index],
    active: index === 1 ? '비활성' : '활성',
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'category', label: '카테고리', width: 'w-[260px]' },
    { key: 'content', label: '내용', width: 'w-full' },
    // { key: 'file', label: '첨부파일', width: 'w-[160px]' },
    { key: 'color', label: '색상', width: 'w-[100px]' },
    { key: 'active', label: '활성여부', width: 'w-[100px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    apiData: any[];
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, apiData = mockData }: Props) => {
    const path = usePathname();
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
                    {apiData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                            redirectUrl={`${path}/${data.forumAreaNo}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
