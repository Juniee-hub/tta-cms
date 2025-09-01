import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '001',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '회원사 동향',
        exhibitionStatus: '전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '002',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '파일',
        exhibitionStatus: '미전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '003',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '공지사항',
        exhibitionStatus: '전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '004',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: 'FAQ',
        exhibitionStatus: '미전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '005',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '회원사 동향',
        exhibitionStatus: '전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '006',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '파일',
        exhibitionStatus: '미전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '007',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '공지사항',
        exhibitionStatus: '전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '008',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: 'FAQ',
        exhibitionStatus: '미전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '009',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '회원사 동향',
        exhibitionStatus: '전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
    {
        id: '010',
        linkText: { link: '/bpt/reference/post-detail', data: '‘게시글 제목’' },
        cate: '파일',
        exhibitionStatus: '미전시',
        view: '0,000',
        exhibitionDay: 'YYYY-MM-DD',
        registrationDay: 'YYYY-MM-DD',
    },
];
const columns = [
    // { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'linkText', label: '제목', width: 'w-full', className: `text-left` },
    { key: 'author', label: '작성자명', width: 'w-[200px]' },
    { key: 'exhibitionStatus', label: '표출여부', width: 'w-[140px]' },
    { key: 'view', label: '조회수', width: 'w-[140px]' },
    // { key: 'exhibitionDay', label: '전시일', width: 'w-[180px]' },
    { key: 'registrationDay', label: '등록일', width: 'w-[180px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    listData?: any[];
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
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
                        {columns.map((column, idx) => (
                            <TableHeaderCell key={column.key + idx} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {listData.map((data, idx) => {
                        return (
                            <TableRowCell
                                key={data.id + idx}
                                data={data}
                                isSelected={selectedRows.includes(data.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                columns={columns}
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
