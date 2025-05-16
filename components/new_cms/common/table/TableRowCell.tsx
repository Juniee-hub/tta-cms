import Image from 'next/image';
import { useRouter } from 'next/navigation';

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
}

const TableRow = ({ data, isSelected, onSelect, columns, redirectUrl }: Props) => {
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
                        <Image src="/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                    </div>
                );
            case 'color':
                return <div className="size-4 place-self-center rounded-full" style={{ backgroundColor: data[key] }} />;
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
        <tr onClick={handleRedirect}>
            {columns.map((column) =>
                column.key === 'checkbox' ? (
                    <td
                        key={column.key}
                        className={`${column.width} ${isCenter(column.width)} h-12 items-center border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {variantHandler(column.key)}
                    </td>
                ) : (
                    <td key={column.key} className={`${column.width} ${isCenter(column.width)} h-12 cursor-pointer items-center border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}>
                        {variantHandler(column.key)}
                    </td>
                )
            )}
        </tr>
    );
};

export default TableRow;
