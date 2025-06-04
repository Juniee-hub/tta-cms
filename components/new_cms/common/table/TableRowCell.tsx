import Image from 'next/image';
import Link from 'next/link';

interface TableRowDataType {
    id: string | number;
    link?: { data: string; link: string };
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
    className?: string;
}

const TableRow = ({ data, isSelected, onSelect, columns, className }: Props) => {
    const isCenter = (width: string) => {
        return width === 'w-full' ? 'text-left' : 'text-center';
    };

    const onMoveUrl = (url: string) => {
        window.open(url, '_blank');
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
            case 'payMoney':
                return (
                    <p>
                        <span className='text-[#1e2124]" pr-[10px] text-[15px] font-medium'>{data[key]?.data}</span>
                        <span className="text-[15px] font-semibold text-[#052561]">{data[key]?.unit}</span>
                    </p>
                );
            case 'shareMoney':
                return (
                    <p className="">
                        <span className='className="text-[15px] text-[#1e2124]" pr-[10px] font-medium'>{data[key]?.data}</span>
                        <span className="text-[15px] font-semibold text-[#052561]">{data[key]?.unit}</span>
                    </p>
                );
            case 'url':
                return (
                    <p onClick={() => onMoveUrl(data[key])} className="w-full cursor-pointer overflow-hidden  text-ellipsis text-[15px] font-normal text-[#1e2124]">
                        {data[key]}
                    </p>
                );
            case 'link':
                return (
                    <Link href={data[key]?.link as string} className="w-[auto]">
                        <p className=" text-[15px] font-normal  text-[#0b50d0] underline">{data[key]?.data}</p>
                    </Link>
                );
            case 'linkText':
                return (
                    <Link href={data[key]?.link as string} className="w-[auto]">
                        <p className=" text-[15px] font-normal  text-[#1e2124]">{data[key]?.data}</p>
                    </Link>
                );
            case 'event':
                return (
                    <p onClick={data[key]?.onClick} className="cursor-pointer">
                        <span className="text-center text-[15px] font-bold text-[#0b50d0] underline">{data[key]?.data}</span>
                        <span className="text-center text-[15px] text-[#1e2124]">{data[key]?.text}</span>
                    </p>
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
