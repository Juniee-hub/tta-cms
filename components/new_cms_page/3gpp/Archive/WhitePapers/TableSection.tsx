import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { THREE_GPP } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        classification: 'Link',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '01',
        classification: 'File',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '02',
        classification: 'Link',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '03',
        classification: 'File',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '04',
        classification: 'Link',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '05',
        classification: 'File',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '06',
        classification: 'Link',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '07',
        classification: 'File',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '08',
        classification: 'Link',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '09',
        classification: 'File',
        title: '제목명',
        author: '저자/출판사명',
        publishDate: 'YYYY.MM.DD',
        downloadCount: '0,000',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'classification', label: '구분', width: 'w-[140px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'author', label: '저자/출판사', width: 'w-[140px]' },
    { key: 'publishDate', label: '출판일', width: 'w-[200px]' },
    { key: 'downloadCount', label: '다운로드 수', width: 'w-[140px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[260px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount }: Props) => {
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
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                            redirectUrl={`${THREE_GPP.ARCHIVE.WHITE_PAPERS}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
