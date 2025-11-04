import { useState, useMemo } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import Pagination from '@/components/new_cms/common/Pagination';
import { useGetCMSExpertHistoryList } from '../hooks/useMemberQueries';

interface Props {
    expertId: number | null;
}

const columns = [
    { key: 'id', label: '이력번호', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'approvalDate', label: '승인일', width: 'flex-[1_0_0]' },
    { key: 'type', label: '구분', width: 'flex-[1_0_0]' },
];

const HistoryManagementModalContent = ({ expertId }: Props) => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    // API 파라미터 구성
    const apiParams = useMemo(() => {
        if (!expertId) return null;
        return {
            expertId: expertId.toString(),
            page: currentPage - 1,
            size: pageSize,
        };
    }, [expertId, currentPage, pageSize]);

    // 이력 목록 조회
    const { data: historyData, isLoading } = useGetCMSExpertHistoryList(
        apiParams || { expertId: '', page: 0, size: 10 },
        !!apiParams
    );

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };

    const histories = historyData?.histories || [];
    const totalCount = historyData?.totalCount || 0;
    const totalPages = historyData?.totalPages || 0;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-10">
                <p>로딩 중...</p>
            </div>
        );
    }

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
                    {histories.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-10 text-center">
                                이력 데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        histories.map((history) => (
                            <tr key={history.historyId} className="text-center">
                                <TableRowCellDetail width={columns[0].width}>
                                    {history.historyId}
                                </TableRowCellDetail>
                                <TableRowCellDetail width={columns[1].width}>
                                    {history.historyContent || '-'}
                                </TableRowCellDetail>
                                <TableRowCellDetail width={columns[2].width}>
                                    {history.historyDate ? new Date(history.historyDate).toLocaleDateString('ko-KR') : '-'}
                                </TableRowCellDetail>
                                <TableRowCellDetail width={columns[3].width}>
                                    {history.historyType || '-'}
                                </TableRowCellDetail>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            <section className="mt-[34px] flex items-center justify-center self-stretch">
                <Pagination 
                    totalPage={totalPages} 
                    currentPage={currentPage} 
                    renderCount={pageSize} 
                    onPageChange={onPageChange} 
                />
            </section>
        </>
    );
};

export default HistoryManagementModalContent;
