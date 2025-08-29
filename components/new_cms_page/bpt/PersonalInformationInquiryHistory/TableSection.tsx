import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '000',
        informationSubjectId: 'testID',
        informationSubjectName: '홍길동',
        handlerInformationId: 'tester',
        handlerInformationName: '홍길동',
        performanceWork: '수정',
        goal: '회원정보변경',
        ip: '66.249.66.169',
        confirmDate: '2025.03.31',
    },
];

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'informationSubjectId', label: '정보주체 ID', width: 'w-full', className: `text-center` },
    { key: 'informationSubjectName', label: '정보주체 이름', width: 'w-[160px]' },
    { key: 'handlerInformationId', label: '취급자정보 ID', width: 'w-[226px]' },
    { key: 'handlerInformationName', label: '취급자정보 이름', width: 'w-[160px]' },
    { key: 'performanceWork', label: '수행 업무', width: 'w-[120px]' },
    { key: 'goal', label: '목적', width: 'w-[226px]' },
    { key: 'ip', label: '접속IP', width: 'w-[200px]' },
    { key: 'confirmDate', label: '확인일', width: 'w-[200px]' },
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
                    {listData.map((data, idx) => {
                        return (
                            <TableRowCell
                                key={data.id + idx}
                                data={data}
                                isSelected={selectedRows.includes(data.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                columns={columns}
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
