'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { usePathname, useRouter } from 'next/navigation';

const baseMockData = {
    id: '00',
    title: '게시글 제목',
    user_id: 'ID',
    user_name: '작성자명',
    registerDate: 'YYYY-MM-DD',
    file: 'File.zip',
    downloadCount: '0,000',
    isVisible: 'Y',
};

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: index.toString().padStart(2, '0'),
    isVisible: index === 1 ? 'N' : 'Y',
}));

const columns = [
    { key: 'idx', label: 'No.', width: 'w-[160px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'user_id', label: '작성자 ID', width: 'w-[160px]' },
    { key: 'user_name', label: '작성자명', width: 'w-[140px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[160px]' },
    { key: 'file', label: '첨부파일', width: 'w-[140px]' },
    { key: 'downloadCount', label: '다운로드 수', width: 'w-[140px]' },
    { key: 'isVisible', label: '표출 여부', width: 'w-[100px]' },
    { key: 'action', label: '관리', width: 'w-[180px]' },
];
interface Props {
    totalCount: number;
    listData: any;
}

const TableSection = ({ totalCount, listData = mockData }: Props) => {
    const path = usePathname();
    const router = useRouter();
    const queryClient = useQueryClient();

    const actions = {
        update: (id: string) => {
            router.push(`${path}/${id}`);
        },
        delete: async (id: string) => {
            const confirmed = onConfirm('삭제하시겠습니까?');
            if (!confirmed) {
                return;
            }
            const url = `${process.env.NEXT_PUBLIC_TDC_API_URL}/board/cmsNoticeDelete`;
            await axios.post(url, {
                boardId: id,
            });
            message.success('처리가 완료되었습니다.');
            await queryClient.invalidateQueries({ queryKey: ['boardNotice'] });
        },
    };

    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);

        if (!confirm) {
            return false;
        }
        return true;
    };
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
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {listData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.id}`}>
                            <div className="flex items-center justify-center gap-2">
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
                                <Button width="w-[66px]" fontWeight="bold" onClick={() => actions.update(data.id)}>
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
