import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Button from '@/components/ui/new-cms/Button';
import CheckBox from '@/components/new_cms/common/CheckBox';
import IconDragHandle from '@/components/icon/new_cms/icon-drag-handle';

interface TableRowDataType {
    id: string | number;
    link?: { data: string; link: string };
    category?: string;
    organization?: string;
    title?: string;
    state?: string;
    registerDate?: string;
    publishDate?: string;
    [key: string]: any; // 동적 속성 허용
}

interface ColumnType {
    key: string;
    label: string;
    width: string;
    className?: string;
    onClick?: () => void;
}
interface Props {
    data: TableRowDataType;
    isSelected?: boolean;
    onSelect?: (id: string | number) => void;
    onClick?: (id?: string | number, key?: string) => void;
    columns: ColumnType[];
    redirectUrl?: string;
    isUnClickable?: boolean;
    className?: string;
    children?: React.ReactNode;
    customVariantHandler?: (key: string) => React.ReactNode;
}

const TableRowCell = ({ data, isSelected = false, onSelect, columns, className, redirectUrl, isUnClickable = false, onClick, children, customVariantHandler }: Props) => {
    const isCenter = (width: string) => {
        return width === 'w-full' ? 'text-left' : 'text-center';
    };

    const onMoveUrl = (url: string) => {
        window.open(url, '_blank');
    };
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: data.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };
    const router = useRouter();

    const variantHandler = (key: string) => {
        switch (key) {
            case 'manage':
                return (
                    <div className="flex items-center gap-[6px]">
                        <Button
                            variant="red"
                            width="w-[66px]"
                            onClick={(e) => {
                                e.stopPropagation();
                                data[key].onClickDeleteButton();
                            }}
                            className="cursor-pointer place-self-center p-0"
                            fontWeight="bold"
                        >
                            삭제
                        </Button>
                        <Button
                            width="w-[66px]"
                            onClick={(e) => {
                                e.stopPropagation();
                                data[key].onClickModifyButton();
                            }}
                            className="cursor-pointer place-self-center p-0"
                            fontWeight="bold"
                        >
                            수정
                        </Button>
                    </div>
                );
            case 'checkbox':
                return <CheckBox isSelected={isSelected} id={data.id} content="" onChange={() => onSelect?.(data.id)} type="checkbox" />;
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
            case 'previewSrc': {
                return (
                    <div className="flex justify-center gap-3">
                        <Image src={data[key] || '/cms/assets/newIcon/preview.svg'} alt="preview" width={28} height={24} className="cursor-pointer place-self-center" />
                    </div>
                );
            }
            case 'file':
                return (
                    <div className="flex justify-center gap-2">
                        <Image src="/cms/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                        {data[key] && <p className="text-[15px] font-normal text-[#052561] underline">{data[key]}</p>}
                    </div>
                );
            case 'color':
                return <div className="size-4 place-self-center rounded-full" style={{ backgroundColor: data[key] }} />;
            case 'dragId':
                return (
                    <div className="flex cursor-move items-center justify-center gap-2" {...attributes} {...listeners}>
                        <IconDragHandle width={20} height={20} />
                    </div>
                );
            case 'resultView':
                return (
                    <div
                        className="cursor-pointer text-[#0b50d0] underline"
                        onClick={(e) => {
                            e.stopPropagation();
                            onClick?.(data.id, 'resultView');
                        }}
                    >
                        결과확인
                    </div>
                );
            case 'delete':
                return (
                    <Button
                        variant="red"
                        width="w-[66px]"
                        onClick={(e) => {
                            e.stopPropagation();
                            onClick?.(data.id, 'delete');
                        }}
                        className="cursor-pointer place-self-center p-0"
                        fontWeight="bold"
                    >
                        삭제
                    </Button>
                );
            case 'select':
                return (
                    <Button width="w-[66px]" fontWeight="bold" onClick={() => onClick?.(data.id, 'select')} className="cursor-pointer place-self-center p-0">
                        선택
                    </Button>
                );
            //TODO: 저장 여부 cell 기능 추가 필요 ( 외부 onClick 주입 )
            case 'isSave':
                return <div className="cursor-pointer text-[15px] font-semibold text-[#0B50D0] underline">{data[key]}</div>;
            case 'stateChange':
                return children;
            // TDC Line
            case 'tdcDiscover':
                return (
                    <div className="flex items-center justify-center gap-2">
                        <Button width="w-[66px]" fontWeight="bold" variant="navy" onClick={() => onClick?.(data.id, 'discover')}>
                            발굴
                        </Button>
                        <Button width="w-[66px]" fontWeight="bold" variant="red" onClick={() => onClick?.(data.id, 'delete')}>
                            삭제
                        </Button>
                    </div>
                );
            case 'action':
                return children;
            case 'custom':
                return children;
            default:
                return typeof data[key] === 'number' ? data[key].toLocaleString() : data[key];
        }
    };

    const handleRedirect = () => {
        if (redirectUrl) {
            router.push(`${redirectUrl}`);
        }
    };

    return (
        <tr onClick={handleRedirect} ref={setNodeRef} style={style}>
            {columns.map((column) => {
                const customContent = customVariantHandler?.(column.key);
                const cellContent = customContent !== undefined && customContent !== null ? customContent : variantHandler(column.key);

                return (
                    <td
                        key={column.key}
                        onClick={(e) => {
                            if (column.key === 'checkbox') {
                                e.stopPropagation();
                                return;
                            }
                            if (column.onClick) {
                                e.stopPropagation();
                                column.onClick();
                                return;
                            }
                            if (onClick) {
                                e.stopPropagation();
                                onClick(data.id, column.key);
                            }
                        }}
                        className={`${column.width} ${isCenter(column.width)} ${
                            isUnClickable ? 'cursor-default' : column.key === 'dragId' ? 'cursor-move' : 'cursor-pointer'
                        } h-auto items-center whitespace-pre break-words border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0 ${column.className}`}
                    >
                        {cellContent}
                    </td>
                );
            })}
        </tr>
    );
};

export default TableRowCell;
