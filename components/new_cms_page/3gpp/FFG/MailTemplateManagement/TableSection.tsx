import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '00',
        linkText: { link: '/bpt/mail/template-management/detail', data: '‘템플릿 제목’' },
        writer: '한국정보통신기술협회',
        registerDay: 'YYYY-MM-DD',
    },
];

const columns = [
    // { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'linkText', label: '템플릿 제목', width: 'w-full' },
    { key: 'writer', label: '작성자', width: 'w-[300px]' },
    { key: 'registerDay', label: '등록일', width: 'w-[300px]' },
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
                            data={{ ...data }}
                            isSelected={selectedRows.includes(idx.toString())}
                            onSelect={(idx: string | number) => handleRowSelect(idx.toString())}
                            columns={columns}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
