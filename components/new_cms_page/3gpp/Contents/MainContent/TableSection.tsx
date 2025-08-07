'use client';

import { usePathname } from 'next/navigation';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';

const mockData = [
    {
        id: '00',
        title: '제목',
        category: 'TTA Event',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '1',
    },
    {
        id: '01',
        title: '제목',
        category: 'TTA Publication',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '2',
    },
    {
        id: '02',
        title: '제목',
        category: '3GPP Article',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '3',
    },
    {
        id: '03',
        title: '제목',
        category: 'Report',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '4',
    },
    {
        id: '04',
        title: '제목',
        category: 'Others',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '5',
    },
    {
        id: '05',
        title: '제목',
        category: 'TTA Event',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '6',
    },
    {
        id: '06',
        title: '제목',
        category: 'TTA Publication',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '7',
    },
    {
        id: '07',
        title: '제목',
        category: '3GPP Article',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '8',
    },
    {
        id: '08',
        title: '제목',
        category: 'Report',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '9',
    },
    {
        id: '09',
        title: '제목',
        category: 'Others',
        viewCount: '0,000',
        downloadCount: '0,000',
        state: '미노출',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        order: '10',
    },
];

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'category', label: '분류', width: 'w-[200px]' },
    { key: 'viewCount', label: '조회수', width: 'w-[140px]' },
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

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
    const path = usePathname();

    //Original Code
    // const [items, setItems] = useState(mockData);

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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.mainContentSeq}`}></TableRowCell>
                    ))}
                </tbody>
            </table>
            {/*<DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>*/}
            {/*    <SortableContext items={items.map((item) => item.id)} strategy={verticalListSortingStrategy}>*/}
            {/*        <table className="w-full table-fixed">*/}
            {/*            <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">*/}
            {/*                <tr>*/}
            {/*                    {columns.map((column) => (*/}
            {/*                        <TableHeaderCell key={column.key} width={column.width}>*/}
            {/*                            {column.label}*/}
            {/*                        </TableHeaderCell>*/}
            {/*                    ))}*/}
            {/*                </tr>*/}
            {/*            </thead>*/}
            {/*            <tbody>*/}
            {/*                {items.map((data) => (*/}
            {/*                    <TableRowCell*/}
            {/*                        key={data.id}*/}
            {/*                        data={data}*/}
            {/*                        isSelected={selectedRows?.includes(data.id)}*/}
            {/*                        onSelect={(id: string | number) => handleRowSelect?.(id.toString())}*/}
            {/*                        columns={columns}*/}
            {/*                        redirectUrl={`${path}/${data.id}?visible=${data.state}`}*/}
            {/*                    />*/}
            {/*                ))}*/}
            {/*            </tbody>*/}
            {/*        </table>*/}
            {/*    </SortableContext>*/}
            {/*</DndContext>*/}
        </section>
    );
};

export default TableSection;
