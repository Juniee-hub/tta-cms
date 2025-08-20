import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';

const baseMockData = {
    id: '00',
    specializedCommittee: 'JTC1 > JTC1',
    standardNumber: '표준번호',
    name: '표준명',
    enactmentDate: 'YYYY-MM-DD',
    revisionDate: 'YYYY-MM-DD',
    verificationDate: 'YYYY-MM-DD',
    state: '제정',
};

const mockData = Array.from({ length: 5 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
}));

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const TableSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[80px]' },
        { key: 'specializedCommittee', label: '전문위원회', width: 'flex-[1_0_0]' },
        { key: 'standardNumber', label: '표준번호', width: 'w-[160px]' },
        { key: 'name', label: '표준명', width: 'w-[120px]' },
        { key: 'enactmentDate', label: '제정일', width: 'flex-[1_0_0]' },
        { key: 'revisionDate', label: '개정일', width: 'flex-[1_0_0]' },
        { key: 'verificationDate', label: '확인일', width: 'flex-[1_0_0]' },
        { key: 'state', label: '상태', width: 'w-[100px]' },
    ];

    return (
        <section className="mt-6 flex w-[1228px] flex-col gap-[15px] self-stretch">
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
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>
            <section className="mt-[34px] flex items-center justify-center self-stretch">
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            </section>
        </section>
    );
};

export default TableSection;
