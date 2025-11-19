import { useMemo, useState } from 'react';
import LoadingDialog from '@/components/common/form/Loading';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';
import { useExpertCommitteeHistoryList } from '../hooks/useMember';

interface Props {
    userId?: string;
}

const PAGE_SIZE = 10;
const RENDER_COUNT = 10;

const columns = [
    { key: 'id', label: 'No', width: 'w-[120px]' },
    { key: 'specializedCommitteeName', label: '위원회구분', width: 'flex-[1_0_0]' },
    { key: 'affiliatedCommitteeName', label: '소속위원회', width: 'flex-[1_0_0]' },
    { key: 'wgName', label: 'WG그룹', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직책', width: 'flex-[1_0_0]' },
    { key: 'state', label: '처리상태', width: 'flex-[1_0_0]' },
    { key: 'appointmentDate', label: '위촉일', width: 'flex-[1_0_0]' },
    { key: 'dismissalDate', label: '해촉일', width: 'flex-[1_0_0]' },
];

const ExpertCommitteeHistory = ({ userId }: Props) => {
    const [currentPage, setCurrentPage] = useState(1);

    const queryEnabled = useMemo(() => !!userId, [userId]);

    const { data, isLoading, isFetching } = useExpertCommitteeHistoryList(
       {
            userId: userId ?? '',
            pageNumber: currentPage - 1,
            pageSize: PAGE_SIZE,
        },
        queryEnabled
    );

    if (!queryEnabled) {
        return null;
    }

    if (isLoading && !data) {
        return <LoadingDialog isLoading={true} />;
    }

    const totalCount = data?.totalCount ?? 0;
    const listData = data?.list ?? [];
    const totalPage = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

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
                    {isFetching && listData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                데이터를 불러오는 중입니다.
                            </td>
                        </tr>
                    ) : listData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                전문 위원회 이력 데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        listData.map((data) => (
                            <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                        ))
                    )}
                </tbody>
            </table>

            {totalCount > 0 && (
                <section className="mt-[34px] flex items-center justify-center self-stretch">
                    <Pagination totalPage={totalPage} currentPage={currentPage} onPageChange={onPageChange} renderCount={RENDER_COUNT} />
                </section>
            )}
        </section>
    );
};

export default ExpertCommitteeHistory;

