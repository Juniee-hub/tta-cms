'use client';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const mockData = [
    {
        id: '00',
        category: '행사',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '01',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '대기',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '02',
        category: '행사',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '완료',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '03',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '04',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '05',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '06',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '07',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '08',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
    {
        id: '09',
        category: '뉴스',
        organization: '기구명',
        title: '제목을 입력해주세요.',
        state: '숨김',
        registerDate: '2025-03-01',
        publishDate: '2025-03-01',
    },
];
const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No.', width: 'w-[120px]' },
    { key: 'category', label: '카테고리', width: 'w-[180px]' },
    { key: 'organization', label: '기구명', width: 'w-[180px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'state', label: '상태', width: 'w-[180px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[180px]' },
    { key: 'publishDate', label: '발행일', width: 'w-[180px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    listData?: any[];
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
    const usePath = usePathname();
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <LinkButton
                    leftIcon={<Image src="/cms/assets/newIcon/viewChart.svg" alt="viewChart" width={20} height={20} className="aspect-square" />}
                    width="w-[164px]"
                    fontWeight="bold"
                    href={`${usePath}/statistical`}
                >
                    조회수 통계 보기
                </LinkButton>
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
                        <TableRowCell
                            key={data.forumNewsNo}
                            data={data}
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => {
                                handleRowSelect(id.toString());
                            }}
                            columns={columns}
                            redirectUrl={`${usePath}/${data.forumNewsNo}?state=${data.state}&category=${data.category}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
