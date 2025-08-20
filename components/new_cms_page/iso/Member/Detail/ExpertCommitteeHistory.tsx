import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';

const baseMockData = {
    specializedCommitteeName: '전문위원회명',
    affiliatedCommitteeName: '소속위원회명',
    wgName: 'WG그룹명',
    position: '전문위원',
    state: '',
    appointmentDate: 'YYYY-MM-DD',
    dismissalDate: '-',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    state: i === 0 ? '활동중' : '활동중지',
    dismissalDate: i === 0 ? '-' : 'YYYY-MM-DD',
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[180px]' },
    { key: 'specializedCommitteeName', label: '위원회구분', width: 'flex-[1_0_0]' },
    { key: 'affiliatedCommitteeName', label: '소속위원회', width: 'flex-[1_0_0]' },
    { key: 'wgName', label: 'WG그룹', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직책', width: 'flex-[1_0_0]' },
    { key: 'state', label: '처리상태', width: 'flex-[1_0_0]' },
    { key: 'appointmentDate', label: '위촉일', width: 'flex-[1_0_0]' },
    { key: 'dismissalDate', label: '해촉일', width: 'flex-[1_0_0]' },
];

const ExpertCommitteeHistory = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [renderCount, setRenderCount] = useState(10);
    const totalCount = 30;

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <h2 className="text-lg font-semibold">전문 위원회 이력</h2>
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

export default ExpertCommitteeHistory;
