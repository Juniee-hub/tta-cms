import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const columns = [
    { key: 'rowNumber', label: 'No', width: 'w-[100px]' },
    { key: 'infoSubjectId', label: '정보주체 ID', width: 'flex-[1_0_0]' },
    { key: 'infoSubjectName', label: '정보주체 이름', width: 'flex-[1_0_0]' },
    { key: 'handlerId', label: '취급자 정보 ID', width: 'flex-[1_0_0]' },
    { key: 'handlerName', label: '취급자 정보 이름', width: 'flex-[1_0_0]' },
    { key: 'task', label: '수행업무', width: 'flex-[1_0_0]' },
    { key: 'purpose', label: '목적', width: 'flex-[1_0_0]' },
    { key: 'accessIp', label: '접속 IP', width: 'flex-[1_0_0]' },
    { key: 'performDate', label: '확인일', width: 'w-[250px]' },
];

interface Props {
    data: {
        id: string;
        rowNumber: string;
        infoSubjectId: string;
        infoSubjectName: string;
        handlerId: string;
        handlerName: string;
        task: string;
        purpose: string;
        accessIp: string;
        performDate: string;
    }[];
    totalCount: number;
    isLoading?: boolean;
    isError?: boolean;
}

const TableSection = ({ data, totalCount, isLoading, isError }: Props) => {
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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center">
                                <div className="flex items-center justify-center">
                                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0B50D0] border-t-transparent"></div>
                                </div>
                            </td>
                        </tr>
                    ) : isError ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-[#6D7882]">
                                데이터를 불러오는 중 오류가 발생했습니다.
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-[#6D7882]">
                                조회된 데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        data.map((row) => (
                            <TableRowCell
                                key={row.id}
                                data={{
                                    id: row.id,
                                    ...row,
                                }}
                                columns={columns}
                                isUnClickable
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
