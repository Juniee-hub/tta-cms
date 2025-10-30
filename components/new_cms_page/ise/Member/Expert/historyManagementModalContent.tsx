import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';

const baseMockData = {
    id: '000',
    affiliation: '소속',
    approvalDate: 'YYYY-MM-DD',
    type: '명장',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `00${i}`,
}));

const columns = [
    { key: 'id', label: '이력번호', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'approvalDate', label: '승인일', width: 'flex-[1_0_0]' },
    { key: 'type', label: '구분', width: 'flex-[1_0_0]' },
];

const HistoryManagementModalContent = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };
    return (
        <>
            <table className="w-[710px] table-fixed">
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
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>
            <section className="mt-[34px] flex items-center justify-center self-stretch">
                <Pagination totalPage={30} currentPage={currentPage} renderCount={10} onPageChange={onPageChange} />
            </section>
        </>
    );
};

export default HistoryManagementModalContent;
