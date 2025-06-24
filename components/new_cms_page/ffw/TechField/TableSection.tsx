import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { FFW } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        category: '카테고리',
        content: '내용',
        color: '#020F27',
        active: '활성',
    },
    {
        id: '01',
        category: '카테고리',
        content: '내용',
        color: '#052561',
        active: '비활성',
    },
    {
        id: '02',
        category: '카테고리',
        content: '내용',
        color: '#083891',
        active: '비활성',
    },
    {
        id: '03',
        category: '카테고리',
        content: '내용',
        color: '#0B50D0',
        active: '비활성',
    },
    {
        id: '04',
        category: '카테고리',
        content: '내용',
        color: '#256EF4',
        active: '비활성',
    },
    {
        id: '05',
        category: '카테고리',
        content: '내용',
        color: '#4C87F6',
        active: '비활성',
    },
    {
        id: '06',
        category: '카테고리',
        content: '내용',
        color: '#86AFF9',
        active: '비활성',
    },
    {
        id: '07',
        category: '카테고리',
        content: '내용',
        color: '#B1CEFB',
        active: '비활성',
    },
    {
        id: '08',
        category: '카테고리',
        content: '내용',
        color: '#D8E5FD',
        active: '비활성',
    },
    {
        id: '09',
        category: '카테고리',
        content: '내용',
        color: '#EEF2F7',
        active: '비활성',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'category', label: '카테고리', width: 'w-[260px]' },
    { key: 'content', label: '내용', width: 'w-full' },
    { key: 'file', label: '첨부파일', width: 'w-[160px]' },
    { key: 'color', label: '색상', width: 'w-[100px]' },
    { key: 'active', label: '활성여부', width: 'w-[100px]' },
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
                            redirectUrl={`${FFW.TECH_FIELD.DEFAULT}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
