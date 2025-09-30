import { cn } from '@/lib/utils';
import Image from 'next/image';

interface CheckboxProps {
    isSelected?: boolean;
    onChange: () => void;
}

const CheckBox = ({ isSelected, onChange }: CheckboxProps) => {
    return (
        <>
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onChange();
                    }}
                    className={`flex h-5 w-5 items-center justify-center border-[0.8px] border-solid border-[#c3c8d1] bg-white`}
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
};

interface Props {
    width: string;
    children?: React.ReactNode;
    imageIcon?: string;
    rowSpan?: number;
    colSpan?: number;
    className?: string;
    innerClassName?: string;
    textClassName?: string;
    keyName?: string;
    variant?: string;
    checkBox?: {
        ids: string[];
        selectedRows: string[];
        onClickSelectAllButton: (id: string[]) => void;
        onClickUnSelectAllButton: () => void;
    };
}

const TitleTopHeadTableCell = ({ children, width, imageIcon, textClassName, innerClassName, rowSpan, colSpan, className, keyName, checkBox, variant = 'lightBlue' }: Props) => {
    const isLineBreak = children?.toString().includes('\n');

    const styles = {
        th: `border-r border-[#E6E8EA] px-5  last:border-r-0 `,
        div: `flex items-center justify-center gap-2`,
        text: `text-[15px] font-bold text-[#052561]`,
    };

    const variantBgStyles = {
        lightBlue: `bg-[#ecf2fe]`,
        blue: `bg-[#d8e5fd]`,
        deepBlue: `bg-[#b1cefb]`,
        lightGray: `bg-[#f4f5f6]`,
        deepGray: `bg-[#e6e8ea]`,
    };

    const handleAll = () => {
        if (checkBox) {
            if (checkBox?.selectedRows.length === 0) {
                checkBox.onClickSelectAllButton(checkBox.ids);
            } else {
                checkBox.onClickUnSelectAllButton();
            }
        }
    };

    if (keyName === 'checkbox') {
        const isAllSelected = !!checkBox && checkBox.ids.length > 0 && checkBox.selectedRows.length === checkBox.ids.length && checkBox.ids.every((id) => checkBox.selectedRows.includes(id));

        return (
            <th className={cn(styles.th, width, className, textClassName || styles.text, variantBgStyles[variant])} rowSpan={rowSpan} colSpan={colSpan}>
                <div className={cn(styles.div, isLineBreak ? 'whitespace-pre-line break-keep' : 'whitespace-nowrap', innerClassName)}>
                    {checkBox && <CheckBox isSelected={isAllSelected} onChange={handleAll} />}
                    {children}
                    {imageIcon && <Image src={imageIcon} alt="icon" width={20} height={20} />}
                </div>
            </th>
        );
    } else {
        return (
            <th className={cn(styles.th, width, className, textClassName || styles.text, variantBgStyles[variant])} rowSpan={rowSpan} colSpan={colSpan}>
                <div className={cn(styles.div, isLineBreak ? 'whitespace-pre-line break-keep' : 'whitespace-nowrap', innerClassName)}>
                    {children}
                    {imageIcon && <Image src={imageIcon} alt="icon" width={20} height={20} />}
                </div>
            </th>
        );
    }
};

export default TitleTopHeadTableCell;
