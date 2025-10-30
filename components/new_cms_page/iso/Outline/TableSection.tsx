import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISO } from '@/constants/routes';
import { OverviewItem } from './api';

interface Props {
    data: OverviewItem[];
    totalCount: number;
    isLoading?: boolean;
    isError?: boolean;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[180px]' },
    { key: 'cmtName', label: 'TC/SC', width: 'w-[250px]' },
    { key: 'content', label: '개요내용', width: 'w-full' },
];

const TableSection = ({ data, totalCount, isLoading, isError }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toString().padStart(2, '0')}</span>개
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
                        data.map((item) => {
                            // cmtName에서 숫자 추출 (예: "SC 2" → "2", "WG11" → "11")
                            const extractNumber = (name: string) => {
                                const match = name.match(/\d+/);
                                return match ? match[0] : item.no.toString();
                            };
                            
                            const tbExpCmtRef = extractNumber(item.cmtName);
                            
                            return (
                                <TableRowCell 
                                    key={item.no} 
                                    data={{
                                        id: item.no,
                                        no: item.no.toString().padStart(3, '0'),
                                        cmtName: item.cmtName,
                                        content: item.content || '-',
                                    }} 
                                    columns={columns} 
                                    redirectUrl={`${ISO.OUTLINE}/${tbExpCmtRef}`} 
                                />
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
