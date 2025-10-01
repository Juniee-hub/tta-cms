'use client';

import { usePathname } from 'next/navigation';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'category', label: '분류', width: 'w-[200px]' },
    { key: 'contentsTypeLabel', label: '구분', width: 'w-[140px]' },
    // { key: 'viewCount', label: '조회수', width: 'w-[140px]' },
    { key: 'downloadCount', label: '다운로드수', width: 'w-[140px]' },
    { key: 'state', label: '상태', width: 'w-[140px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[260px]' },
    // { key: 'dragId', label: '순서', width: 'w-[100px]' },
];

interface Props {
    totalCount: number;
    selectedRows?: string[];
    handleRowSelect?: (id: string) => void;
    listData?: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ totalCount, listData }: Props) => {
    const path = usePathname();

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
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
                    {listData?.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.mainContentSeq}`}></TableRowCell>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
