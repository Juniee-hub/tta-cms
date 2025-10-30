'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { usePathname } from 'next/navigation';

const mockData = [
    { title: '용어제안 답변 템플릿', id: 11 },
    { title: '수정문의 답변 템플릿', id: 10 },
    { title: '공지사항 문의 답변 템플릿', id: 9 },
    { title: '서비스 사용법 문의 답변 템플릿', id: 8 },
    { title: 'OpenAPI 반려 알림 템플릿', id: 7 },
    { title: 'OpenAPI 승인 알림 템플릿', id: 6 },
    { title: 'OpenAPI 접수확인 템플릿', id: 5 },
    { title: '용어제안 접수확인 템플릿', id: 4 },
    { title: '수정문의 접수확인 템플릿', id: 3 },
    { title: '공지사항 문의 접수확인 템플릿', id: 2 },
    { title: '서비스 사용법 문의 접수확인 템플릿', id: 1 },
];

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'title', label: '제목', width: 'w-full' },
];

interface Props {
    listData: any;
}

const TableSection = ({ listData = mockData }: Props) => {
    const path = usePathname();
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.id}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
