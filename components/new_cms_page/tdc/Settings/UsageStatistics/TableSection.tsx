import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

//TODO: 실제 타입 정의 필요
interface Props {
    columns: any[];
    datas: any[];
    height?: string;
}

const TableSection = ({ columns, datas, height = 'h-72' }: Props) => {
    return (
        <>
            <div className={`${height} w-full overflow-y-auto`}>
                <table className="table-fixed">
                    <thead className="sticky top-0 z-10 h-12">
                        <tr>
                            {columns.map((column) => (
                                <TableHeaderCell key={column.key} width="flex-[1_0_0]">
                                    {column.label}
                                </TableHeaderCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {datas?.map((data) => (
                            <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TableSection;
