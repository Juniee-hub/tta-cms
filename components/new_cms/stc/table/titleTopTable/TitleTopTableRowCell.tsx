'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Button from '@/components/ui/new-cms/Button';
import { cn } from '@/lib/utils';
import Input from '@/components/ui/new-cms/Input';
import { useId } from 'react';
import { RadioInput } from '@/components/new_cms/stc/input';
import ControlledCheckBox from '@/components/new_cms/common/form/ControlledCheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';

interface TableRowDataType {
    id?: string | number;
    link?: { data: string; link: string };
    category?: string;
    organization?: string;
    title?: string;
    state?: string;
    registerDate?: string;
    publishDate?: string;
    orgPosition?: any;
    activityStatus?: any;
    isRepresentative?: any;
    recommendationDate?: any;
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
}

const TitleTopTableRowCell = ({ data, isSelected = false, onSelect, columns, className, redirectUrl, isUnClickable = false, onClick, children }: Props) => {
    const id = useId();
    const router = useRouter();
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: data.id as string });

    const isCenter = (width: string) => {
        return width === 'w-full' ? 'text-left' : 'text-center';
    };

    function handleDropdownLabel(label: string, currentValue: string) {
        return currentValue === `` ? label : currentValue;
    }

    const onMoveUrl = (url: string) => {
        window.open(url, '_blank');
    };

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const variantHandler = (key: string) => {
        if (key.includes('isChanged-') && data[key] && data[key].changed !== undefined) {
            return <div className={data[key].changed === true ? `h-full w-full bg-[#ecf2fe]` : `bg-white`}>{data[key].text}</div>;
        } else if (key.includes('input-')) {
            if (key === 'input-검토내용(1)(2)') {
                return (
                    <div className="flex gap-[10px]">
                        <Input name={key + `-1`} />
                        <Input name={key + `-2`} />
                    </div>
                );
            } else {
                return <Input name={key} />;
            }
        } else {
            switch (key) {
                case `committeeNames`: {
                    return (
                        <>
                            {data[key].map((item, idx) => (
                                <div
                                    key={idx + id + `committeeNames`}
                                    className={cn('flex items-center  justify-start bg-white px-[20px] py-[12.5px]', idx < data[key].length - 1 && ` border-b-[1px] border-[#e6e8ea]`)}
                                >
                                    {item}
                                </div>
                            ))}
                        </>
                    );
                }
                case `positions`: {
                    return (
                        <>
                            {data[key].map((item, idx) => (
                                <div
                                    key={idx + id + `positions`}
                                    className={cn('flex  items-center   justify-center bg-white  py-[12.5px]', idx < data[key].length - 1 && ` border-b-[1px] border-[#e6e8ea]`)}
                                >
                                    {item}
                                </div>
                            ))}
                        </>
                    );
                }
                case `reason`: {
                    return <Input name={key + id} value={data[key]} onChange={(e) => { }} />;
                }
                case `changeDate`: {
                    return (
                        <div className="flex items-center justify-center gap-1.5">
                            <p className="text-center text-[15px] font-normal text-[#1e2124]">{data[key]?.date as string}</p>
                            <Input name={[key] + id} value={data[key]?.inputValue} className="w-[140px]" onChange={(e) => { }} />
                        </div>
                    );
                }
                case `orgPosition`: {
                    const value: string = typeof data.orgPosition === 'object' ? data.orgPosition?.currentValue ?? '' : (data.orgPosition as string) ?? '';
                    const items = ['위원', '간사', '책임자'];
                    return (
                        <Dropdown
                            className="h-[44px] w-[140px]"
                            items={items}
                            currentValue={value}
                            label={handleDropdownLabel('선택', value)}
                            onChangeValue={(next: string) => data.orgPosition?.onChange?.(next)}
                        />
                    );
                }
                case `activityStatus`: {
                    const value: string = typeof data.activityStatus === 'object' ? data.activityStatus?.currentValue ?? '' : (data.activityStatus as string) ?? '';
                    const items = ['해임', '활동중'];
                    return (
                        <Dropdown
                            className="h-[44px] w-[140px]"
                            items={items}
                            currentValue={value}
                            label={handleDropdownLabel('선택', value)}
                            onChangeValue={(next: string) => data.activityStatus?.onChange?.(next)}
                        />
                    );
                }
                case `isRepresentative`: {
                    const value: string = typeof data.isRepresentative === 'object' ? data.isRepresentative?.currentValue ?? '' : (data.isRepresentative as string) ?? '';
                    const items = ['대표아님', '대표'];
                    return (
                        <Dropdown
                            className="h-[44px] w-[140px]"
                            items={items}
                            currentValue={value}
                            label={handleDropdownLabel('선택', value)}
                            onChangeValue={(next: string) => data.isRepresentative?.onChange?.(next)}
                        />
                    );
                }
                case `recommendationDate`: {
                    const value: string = typeof data.recommendationDate === 'object' ? data.recommendationDate?.currentValue ?? '' : (data.recommendationDate as string) ?? '';
                    const items = ['일반위원', '특별위원'];
                    return (
                        <div className="flex items-center justify-center gap-1.5">
                            <p className="text-center text-[15px] font-normal text-[#1e2124]">{data[key]?.date as string}</p>
                            <Dropdown
                                className="h-[44px] w-[140px]"
                                items={items}
                                currentValue={value}
                                label={handleDropdownLabel('선택', value)}
                                onChangeValue={(next: string) => data.recommendationDate?.onChange?.(next)}
                            />
                        </div>
                    );
                }
                case `isProcessed`: {
                    return (
                        <div className="flex items-center gap-2.5">
                            <Button width="w-[66px]" fontWeight="bold" variant="default" onClick={data[key]?.onReject}>
                                거부
                            </Button>
                            <Button width="w-[66px]" fontWeight="bold" variant="red" onClick={data[key]?.onDelete}>
                                삭제
                            </Button>
                            <Button width="w-[66px]" fontWeight="bold" variant="navy" onClick={data[key]?.onApprove}>
                                승인
                            </Button>
                        </div>
                    );
                }
                case 'NoWithCheckbox': {
                    const rowChecked = data[key].isInclued || false;

                    if (data[key].onClick !== undefined) {
                        return (
                            <div className="flex items-center justify-center gap-[6px]" onClick={(e) => e.stopPropagation()}>
                                <label className="hidden"></label>
                                <ControlledCheckBox checked={rowChecked} onCheckedChange={(next) => data[key].onClick(next)} />
                                <p
                                    className="text-center text-[15px] font-normal leading-[10%] text-[#1e2124]"
                                    onClick={() => {
                                        data[key].onClick(!rowChecked);
                                    }}
                                >
                                    {data[key]?.idx}
                                </p>
                            </div>
                        );
                    } else {
                        return (
                            <div className="flex items-center justify-center gap-[6px]" onClick={(e) => e.stopPropagation()}>
                                <label className="hidden"></label>
                                <ControlledCheckBox label={data[key]?.idx as string} />
                            </div>
                        );
                    }
                }
                case `isAttend`:
                    return (
                        <div className="flex w-full justify-center">
                            <RadioInput
                                options={[
                                    { value: '제정', label: '제정' },
                                    { value: '개정', label: '개정' },
                                    { value: '폐지', label: '폐지' },
                                ]}
                                defaultValue={data[key]}
                                name={key + id}
                            />
                        </div>
                    );
                case `isSubmissionContributed`:
                    return (
                        <div className="flex w-full justify-center">
                            <RadioInput
                                options={[
                                    { value: '제출', label: '제출' },
                                    { value: '미제출', label: '미제출' },
                                ]}
                                defaultValue={data[key]}
                                name={key + id}
                            />
                        </div>
                    );
                case `isAvailable`:
                    if (data[key] === '유효') {
                        return <p className="text-center text-[15px] font-normal ">{data[key]}</p>;
                    } else {
                        return <p className="text-center text-[15px] font-normal  text-[#f64c58]">{data[key]}</p>;
                    }

                case 'isAdopted':
                    return (
                        <div>
                            <RadioInput
                                options={[
                                    { value: 'Y', label: 'Y' },
                                    { value: 'N', label: 'N' },
                                ]}
                                defaultValue={data[key]}
                                name={key + id}
                            />
                        </div>
                    );
                case 'standardNumInput':
                    return (
                        <div>
                            <Input name={key + id} />
                        </div>
                    );
                case 'opinionButton':
                    return (
                        <div onClick={data[key]?.onClick} className="cursor-pointer">
                            {data[key].text}
                        </div>
                    );
                case 'register':
                    const styles = {
                        ctn: `w-full flex justify-center cursor-pointer`,
                        active: `bg-[#052561] text-white`,
                        innerCtn: `max-w-[109px] group h-9 flex justify-center items-center gap-1.5 bg-white px-2.5 rounded-[5px] border border-solid border-[#e6e8ea] transition-all duration-2`,
                        text: `font-bold text-[15px] leading-[10%] text-center text-[#1e2124] transition-all duration-2`,
                    };

                    const registerHref = data[key].pathname
                        ? { pathname: data[key].pathname, query: data[key].query || {} }
                        : { pathname: data[key].url };

                    return (
                        <div className={cn(styles.ctn)}>
                            <Link href={registerHref} className={cn(styles.innerCtn, `cursor-pointer`)}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" viewBox="0 0 19 18" fill="none">
                                    <path d="M14.5 8.25H10V3.75H8.5V8.25H4V9.75H8.5V14.25H10V9.75H14.5V8.25Z" className="fill-[#256EF4] " />
                                </svg>
                                <p className={cn(styles.text)}>의견서등록</p>
                            </Link>
                        </div>
                    );

                case 'review':
                    const reviewStyles = {
                        ctn: `w-full flex justify-center`,
                        active: `bg-[#052561] text-white`,
                        innerCtn: `max-w-[109px] group h-9 flex justify-center items-center gap-1.5 bg-white px-2.5 rounded-[5px] border border-solid border-[#e6e8ea] transition-all duration-2`,
                        text: `font-medium text-[15px] leading-[10%] text-center text-[#1e2124] transition-all duration-2`,
                    };
                    if (data[key] !== '') {
                        return (
                            <div className={cn(reviewStyles.ctn)}>
                                <Link href={{ pathname: data[key].url, query: { propel: data[key]?.propel } }} className={cn(reviewStyles.innerCtn, reviewStyles.active)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" viewBox="0 0 19 18" fill="none">
                                        <path d="M14.5 8.25H10V3.75H8.5V8.25H4V9.75H8.5V14.25H10V9.75H14.5V8.25Z" className="fill-white" />
                                    </svg>
                                    <p className={cn(reviewStyles.text, reviewStyles.active)}>검토결과서</p>
                                </Link>
                            </div>
                        );
                    } else {
                        return (
                            <div className={cn(reviewStyles.ctn)}>
                                <Link href={{ pathname: data[key].url, query: { propel: data[key]?.propel } }} className={cn(reviewStyles.innerCtn, `cursor-default`)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" viewBox="0 0 19 18" fill="none">
                                        <path d="M14.5 8.25H10V3.75H8.5V8.25H4V9.75H8.5V14.25H10V9.75H14.5V8.25Z" className="fill-[#256EF4] " />
                                    </svg>
                                    <p className={cn(reviewStyles.text)}>검토결과서</p>
                                </Link>
                            </div>
                        );
                    }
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
                case 'manageReply':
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
                                width="w-[92px]"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    data[key].reply.onClickReplyButton();
                                }}
                                className="cursor-pointer place-self-center p-0"
                                fontWeight="bold"
                            >
                                {data[key].reply.isReplied === true ? '답변확인' : '답변등록'}
                            </Button>
                        </div>
                    );
                case 'checkbox':
                    return (
                        <>
                            <div className="flex items-center  justify-center">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onSelect?.(data.id as string);
                                    }}
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border-[0.8px] border-solid border-[#c3c8d1] bg-white`}
                                    aria-pressed={isSelected || isSelected}
                                >
                                    {isSelected && (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="#256EF4">
                                            <path d="M8.33363 12.989L5.58947 10.2448L4.41113 11.4231L8.33363 15.3456L16.4228 7.25646L15.2445 6.07812L8.33363 12.989Z" />
                                        </svg>
                                    )}
                                    {isSelected === undefined && isSelected && (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="#256EF4">
                                            <path d="M8.33363 12.989L5.58947 10.2448L4.41113 11.4231L8.33363 15.3456L16.4228 7.25646L15.2445 6.07812L8.33363 12.989Z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </>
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
                    if (data[key]?.link !== undefined) {
                        return (
                            <Link href={data[key]?.link as string} className="w-[auto]">
                                <p className=" text-[15px] font-normal  text-[#0b50d0] underline">{data[key]?.data}</p>
                            </Link>
                        );
                    } else {
                        return <p className=" text-[15px] font-normal  text-[#0b50d0] underline">{data[key]?.data}</p>;
                    }
                case 'linkText':
                    const query = data[key]?.param;
                    if (data[key]?.link !== undefined) {
                        return (
                            <Link href={{ pathname: data[key]?.link as string, query: query }} className="group w-[auto]">
                                <p className=" duration-1 text-[15px]  font-normal text-[#1e2124]">{data[key]?.data}</p>
                            </Link>
                        );
                    } else {
                        return <p className=" text-[15px] font-normal  text-[#1e2124] underline">{data[key]?.data}</p>;
                    }

                case 'event':
                    return (
                        <p onClick={data[key]?.onClick} className="cursor-pointer">
                            <span className={cn('text-center text-[15px] font-bold text-[#0b50d0] underline', data[key]?.className)}>{data[key]?.data}</span>
                            {data[key]?.text && <span className="text-center text-[15px] text-[#1e2124]">{data[key]?.text}</span>}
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
                    if (data[key] === '없음') {
                        return <></>;
                    } else {
                        return (
                            <div className="flex justify-center gap-2">
                                <Image src="/cms/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                                {data[key] && <p className="text-[15px] font-normal text-[#052561] underline">{data[key]}</p>}
                            </div>
                        );
                    }

                case 'fileDownload':
                    if (!data[key]) {
                        return <></>;
                    }
                    const fileName = data[key]?.file?.name || data[key]?.fileName || '';
                    return (
                        <div
                            className="flex justify-center gap-2 cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (data[key]?.onClick) {
                                    data[key].onClick();
                                } else if (data[key]?.file) {
                                    const file = data[key].file;
                                    const link = document.createElement('a');
                                    link.href = file.url;
                                    link.download = file.name || 'download';
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                }
                            }}
                        >
                            <Image src="/cms/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                            {fileName && <p className="text-[15px] font-normal text-[#052561] underline">{fileName}</p>}
                        </div>
                    );
                case 'color':
                    return <div className="size-4 place-self-center rounded-full" style={{ backgroundColor: data[key] }} />;
                case 'dragId':
                    return (
                        <div className="flex cursor-move items-center justify-center gap-2" {...attributes} {...listeners}>
                            <Image src="/cms/assets/newIcon/drag.svg" alt="drag" width={20} height={20} className="place-self-center" />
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
                //TODO: 저장 여부 cell 기능 추가 필요 ( 외부 onClick 주입 )
                case 'isSave':
                    return <div className="cursor-pointer text-[15px] font-semibold text-[#0B50D0] underline">{data[key]}</div>;
                case 'stateChange':
                    return children;
                case 'clickable':
                    return (
                        <p className="cursor-pointer underline" onClick={data[key]?.onClick}>
                            {data[key].text}
                        </p>
                    );
                case 'clickableBlue':
                    return (
                        <div className="text-[#0B50D0]" onClick={data[key]?.onClick}>
                            {data[key].text}
                        </div>
                    );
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

                default:
                    return typeof data[key] === 'number' ? data[key].toLocaleString() : data[key];
            }
        }
    };

    const onClickRedirectButton = () => {
        if (redirectUrl) {
            router.push(`${redirectUrl}`);
        }
    };

    return (
        <tr onClick={onClickRedirectButton} ref={setNodeRef} style={style} className={cn(onClick !== undefined && 'cursor-pointer')}>
            {columns.map((column) => (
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
                    className={cn(
                        `${column.width} ${isCenter(column.width)} ${isUnClickable ? 'cursor-default' : column.key === 'dragId' ? 'cursor-move' : ''
                        } h-auto items-center whitespace-pre break-words border-r border-[#E6E8EA]  text-[15px] last:border-r-0 ${column.className}`,
                        className,
                        (column?.onClick !== undefined || onClick !== undefined) && 'cursor-pointer',
                        'px-5'
                    )}
                >
                    {variantHandler(column.key)}
                </td>
            ))}
        </tr>
    );
};

export default TitleTopTableRowCell;
