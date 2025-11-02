'use client';

import { useRouter } from 'next/navigation';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import LoadingDialog from '@/components/common/form/Loading';
import { ISO } from '@/constants/routes';
import { BoardItem } from '../api/notificationYard';
import { useDeleteBoard } from '../hooks/useNotificationYard';

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'status', label: '처리상태', width: 'w-[180px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'userId', label: '작성자 ID', width: 'w-[180px]' },
    { key: 'userName', label: '작성자명', width: 'w-[180px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[180px]' },
    { key: 'isVisible', label: '표출 여부', width: 'w-[140px]' },
    { key: 'action', label: '관리', width: 'w-[180px]' },
];

interface Props {
    listData: BoardItem[];
    totalCount: number;
    isLoading: boolean;
}

const TableSection = ({ listData, totalCount, isLoading }: Props) => {
    const router = useRouter();
    const deleteBoard = useDeleteBoard();

    const onConfirm = (id: number, message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        confirm: (id: number) => {
            router.push(`${ISO.NOTIFICATION_CENTER.QNA}/${id}`);
        },
        delete: (id: number) => {
            onConfirm(id, '삭제 하시겠습니까?', () => {
                deleteBoard.mutate(
                    { boardId: id },
                    {
                        onSuccess: () => {
                            alert('삭제되었습니다.');
                        },
                        onError: () => {
                            alert('삭제에 실패했습니다.');
                        },
                    }
                );
            });
        },
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 표시용 데이터 변환
    const displayData = listData.map((item) => ({
        id: item.boardId,
        status: item.processStatus === 1 ? '답변완료' : '답변대기',
        title: item.title || '-',
        userId: item.creator || '-',
        userName: item.creator || '-',
        registerDate: item.createdDate ? item.createdDate.split('T')[0] : '-',
        isVisible: item.potShowFlag || 'Y',
        management: '',
        processStatus: item.processStatus,
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <div className="flex items-center gap-3">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                    </h3>
                </div>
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
                    {displayData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        displayData.map((data) => (
                            <TableRowCell key={data.id} data={data} columns={columns} isUnClickable>
                                <div className="flex items-center justify-center gap-2 *:h-10">
                                    <Button
                                        width="w-[66px]"
                                        fontWeight="bold"
                                        variant="red"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            actions.delete(data.id);
                                        }}
                                    >
                                        삭제
                                    </Button>
                                    <Button
                                        width="w-[80px]"
                                        fontWeight="bold"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            actions.confirm(data.id);
                                        }}
                                    >
                                        {data.status === '답변완료' ? '답변확인' : '답변등록'}
                                    </Button>
                                </div>
                            </TableRowCell>
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
