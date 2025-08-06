import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
}

const baseMockData = {
    id: '0',
    type: '',
    content: 'ISO/IEC JTC 1(Joint Technical Committee 1)은 ISO(International Organization for',
};

const mockTypeData = ['JTC1', 'WG11', 'WG12', 'SC2', 'SC6', 'SC7', 'SC22', 'SC24', 'SC27', 'SC29'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    type: mockTypeData[i],
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[180px]' },
    { key: 'type', label: 'TC/SC', width: 'w-[250px]' },
    { key: 'content', label: '개요내용', width: 'w-full' },
];

const TableSection = ({ totalCount }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex self-stretch text-[15px]">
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISO.OUTLINE}/${data.id}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
