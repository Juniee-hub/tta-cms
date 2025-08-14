import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import { ISO } from '@/constants/routes';

const baseMockData = {
    id: '0',
    title: '제목명',
    userId: 'id',
    userName: '작성자명',
    registerDate: 'YYYY.MM.DD',
    file: '',
    downloadCount: '0',
    isVisible: 'Y',
    management: '',
};

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'userId', label: '작성자 ID', width: 'w-[180px]' },
    { key: 'userName', label: '작성자명', width: 'w-[180px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[180px]' },
    { key: 'file', label: '첨부파일', width: 'w-[140px]' },
    { key: 'downloadCount', label: '다운로드 수', width: 'w-[140px]' },
    { key: 'isVisible', label: '표출 여부', width: 'w-[140px]' },
    { key: 'action', label: '관리', width: 'w-[180px]' },
];

interface Props {
    totalCount: number;
}

const TableSection = ({ totalCount }: Props) => {
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        delete: (id: string) => {
            onConfirm('삭제 하시겠습니까?', () => {});
        },
        update: (id: string) => {
            onConfirm('수정 하시겠습니까?', () => {});
        },
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <div className="flex items-center gap-3">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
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
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISO.NOTIFICATION_CENTER.NOTICE}/${data.id}`}>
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
                                    width="w-[66px]"
                                    fontWeight="bold"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        actions.update(data.id);
                                    }}
                                >
                                    수정
                                </Button>
                            </div>
                        </TableRowCell>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
