import Image from 'next/image';
import Link from 'next/link';

interface TableRowDataType {
    id: string | number;
    category?: string;
    organization?: string;
    title?: string;
    status?: string;
    registerDate?: string;
    publishDate?: string;
}

interface ColumnType {
    key: string;
    label: string;
    width: string;
    className?: string;
}
interface Props {
    data: TableRowDataType;
    isSelected?: boolean;
    onSelect?: (id: string | number) => void;
    columns: ColumnType[];
}

const TableRow = ({ data, isSelected, onSelect, columns }: Props) => {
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
            case 'link':
                return (
                    <Link href="/manage/list-of-application/application" className="w-[auto]">
                        <p className=" text-[15px] font-normal leading-[10%] text-[#0b50d0] underline">{data[key]}</p>
                    </Link>
                );
            //TODO: 추후 파일 다운로드 로직 필요
            case 'file':
                return <Image src="/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />;
            default:
                return data[key];
        }
    };
    return (
        <tr>
            {columns.map((column) => (
                <td
                    key={column.key}
                    className={`${column.className ? column.className : isCenter(column.width)} ${column.width} h-12 items-center border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}
                >
                    {variantHandler(column.key)}
                </td>
            ))}
        </tr>
    );
};

export default TableRow;
