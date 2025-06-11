import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface TableRowDataType {
    id: string | number;
    category?: string;
    organization?: string;
    title?: string;
    state?: string;
    registerDate?: string;
    publishDate?: string;
}

interface ColumnType {
    key: string;
    label: string;
    width: string;
}
interface Props {
    data: TableRowDataType;
    isSelected?: boolean;
    onSelect?: (id: string | number) => void;
    columns: ColumnType[];
    redirectUrl?: string;
    isUnClickable?: boolean;
}

const TableRow = ({ data, isSelected, onSelect, columns, redirectUrl, isUnClickable = false }: Props) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: data.id });
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };
    const router = useRouter();
    const isCenter = (width: string) => {
        return width === 'w-full' ? 'text-left' : 'text-center';
    };

    const variantHandler = (key: string) => {
        switch (key) {
            case 'checkbox':
                return (
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                            e.stopPropagation();
                            onSelect?.(data.id);
                        }}
                    />
                );
            //TODO: 추후 파일 다운로드 로직 필요
            case 'file':
                return (
                    <div className="flex justify-center gap-3">
                        <Image src="/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                    </div>
                );
            case 'color':
                return <div className="size-4 place-self-center rounded-full" style={{ backgroundColor: data[key] }} />;
            case 'dragId':
                return (
                    <div className="flex cursor-move items-center justify-center gap-2" {...attributes} {...listeners}>
                        <Image src="/assets/newIcon/drag.svg" alt="drag" width={20} height={20} className="cursor-pointer place-self-center" />
                        {data['id']}
                    </div>
                );
            default:
                return data[key];
        }
    };

    const handleRedirect = () => {
        if (redirectUrl) {
            router.push(`${redirectUrl}`);
        }
    };

    return (
        <tr onClick={handleRedirect} ref={setNodeRef} style={style}>
            {columns.map((column) =>
                column.key === 'checkbox' ? (
                    <td
                        key={column.key}
                        className={`${column.width} ${isCenter(column.width)} h-auto items-center border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {variantHandler(column.key)}
                    </td>
                ) : (
                    <td
                        key={column.key}
                        className={`${column.width} ${isCenter(column.width)} ${
                            isUnClickable ? 'cursor-default' : column.key === 'dragId' ? 'cursor-move' : 'cursor-pointer'
                        } h-auto items-center whitespace-pre break-words border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}
                    >
                        {variantHandler(column.key)}
                    </td>
                )
            )}
        </tr>
    );
};

export default TableRow;
