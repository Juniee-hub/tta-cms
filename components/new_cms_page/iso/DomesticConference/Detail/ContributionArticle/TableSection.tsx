import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

interface Props {
    totalCount: number;
    listData: any[];
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
    { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
    { key: 'email', label: '대표 이메일', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
    { key: 'contributionArticleCount', label: '기고서 N문서', width: 'flex-[1_0_0]' },
    { key: 'contributionArticleName', label: '기고서명', width: 'flex-[1_0_0]' },
    { key: 'contributionArticleFile', label: '기고서 파일', width: 'flex-[1_0_0]' },
    { key: 'submissionDate', label: '제출일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount, listData }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <h3 className="font-medium text-[#6D7882]">
                총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
            </h3>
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
                    {listData.length > 0 ? (
                        listData.map((data, index) => (
                            <TableRowCell key={data.id || index} data={data} columns={columns} />
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                등록된 게시물이 없습니다.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
