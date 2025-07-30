import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { usePathname } from 'next/navigation';

const baseMockData = {
    id: '00',
    title: '주요 작업항목 진행 현황 제목 01',
    useStatus: '사용',
    registerDate: 'YYYY-MM-DD HH:MM:SS',
    order: 1,
};

const mockData = Array.from({ length: 4 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    useStatus: i === 1 ? '미사용' : '사용',
    order: i + 1,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'useStatus', label: '사용여부', width: 'w-[240px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[360px]' },
    { key: 'order', label: '순서', width: 'w-[120px]' },
];

interface Props {
    totalCount: number;
    listData?: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ totalCount, listData = mockData }: Props) => {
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
                    {listData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.projectSeq}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
