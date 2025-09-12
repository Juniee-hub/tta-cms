import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { closestCenter, DndContext } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { usePathname } from 'next/navigation';

//TODO: 추후 허용된 도메인의 이미지 주소로 변경, 데이터 적용 필요
const mockData = [
    {
        id: '00',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '1',
    },
    {
        id: '01',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '2',
    },
    {
        id: '02',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '3',
    },
    {
        id: '03',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '4',
    },
    {
        id: '04',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '5',
    },
    {
        id: '05',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '6',
    },
    {
        id: '06',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '7',
    },
    {
        id: '07',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '8',
    },
    {
        id: '08',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '9',
    },
    {
        id: '09',
        previewSrc: '',
        organizationName: '기업/단체명',
        href: 'https://www.tta.or.kr',
        visible: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '10',
    },
];

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'previewSrc', label: '로고', width: 'w-[120px]' },
    { key: 'organizationName', label: '제목', width: 'flex-[1_0_0]' },
    { key: 'href', label: '링크', width: 'flex-[1_0_0]' },
    { key: 'visible', label: '노출여부', width: 'w-[120px]' },
    { key: 'registerDate', label: '등록일', width: 'flex-[1_0_0]' },
    // { key: 'dragId', label: '순서', width: 'w-[100px]' },
];

interface Props {
    totalCount: number;
    selectedRows?: string[];
    handleRowSelect?: (id: string) => void;
    listData?: Array<{
        id: string;
        [key: string]: string | string[] | undefined | null | [];
    }>;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
    const path = usePathname();
    // const [items, setItems] = useState(listData);

    // const handleDragEnd = (event: DragEndEvent) => {
    //     const { active, over } = event;
    //     if (active.id !== over?.id) {
    //         const oldIndex = items.findIndex((item) => item.id === active.id);
    //         const newIndex = items.findIndex((item) => item.id === over?.id);
    //         setItems(arrayMove(items, oldIndex, newIndex));
    //     }
    // };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            {/*<DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>*/}
            <DndContext collisionDetection={closestCenter}>
                <SortableContext items={listData.map((item) => item.id)} strategy={verticalListSortingStrategy}>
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
                                    key={data.id}
                                    data={data}
                                    isSelected={selectedRows?.includes(data.id)}
                                    onSelect={(id: string | number) => handleRowSelect?.(id.toString())}
                                    columns={columns}
                                    redirectUrl={`${path}/${data.memberSeq}`}
                                />
                            ))}
                        </tbody>
                    </table>
                </SortableContext>
            </DndContext>
        </section>
    );
};

export default TableSection;
