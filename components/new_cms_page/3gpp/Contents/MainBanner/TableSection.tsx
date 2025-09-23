import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { usePathname } from 'next/navigation';

//TODO: 추후 허용된 도메인의 이미지 주소로 변경, 데이터 적용 필요
const mockData = [
    {
        id: '00',
        previewSrc: '',
        title: '제목',
        visible: '노출',
        alignment: '좌측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '1',
    },
    {
        id: '01',
        previewSrc: '',
        title: '제목',
        visible: '노출',
        alignment: '좌측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '2',
    },
    {
        id: '02',
        previewSrc: '',
        title: '제목',
        visible: '노출',
        alignment: '좌측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '3',
    },
    {
        id: '03',
        previewSrc: '',
        title: '제목',
        visible: '노출',
        alignment: '좌측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '4',
    },
    {
        id: '04',
        previewSrc: '',
        title: '제목',
        visible: '노출',
        alignment: '좌측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '5',
    },
    {
        id: '05',
        previewSrc: '',
        title: '제목',
        visible: '미노출',
        alignment: '중앙',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '6',
    },
    {
        id: '06',
        previewSrc: '',
        title: '제목',
        visible: '미노출',
        alignment: '우측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '7',
    },
    {
        id: '07',
        previewSrc: '',
        title: '제목',
        visible: '미노출',
        alignment: '우측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '8',
    },
    {
        id: '08',
        previewSrc: '',
        title: '제목',
        visible: '미노출',
        alignment: '우측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '9',
    },
    {
        id: '09',
        previewSrc: '',
        title: '제목',
        visible: '미노출',
        alignment: '우측',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '10',
    },
];

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'previewSrc', label: '미리보기', width: 'w-[120px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'visible', label: '노출여부', width: 'w-[200px]' },
    // { key: 'alignment', label: '정렬', width: 'w-[200px]' },
    { key: 'createdDate', label: '등록일', width: 'w-[320px]' },
    // { key: 'dragId', label: '순서', width: 'w-[100px]' },
];
interface Props {
    totalCount: number;
    listData: Array<{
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.bannerId}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
