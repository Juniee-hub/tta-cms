import { cn } from '@/lib/utils';
import Image from 'next/image';

interface CheckboxProps {
    isSelected?: boolean;
    onChange: () => void;
}

const CheckBox = ({ isSelected, onChange }: CheckboxProps) => {
    return (
        <>
            <label className="hidden"></label>
            <input
                type="checkbox"
                checked={isSelected}
                onChange={(e) => {
                    e.stopPropagation();
                    onChange();
                }}
                className="h-[20px] w-[20px] cursor-pointer rounded-full"
            />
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
        handleSelectAll: (id: string[]) => void;
        handleUnSelectAll: () => void;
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
                checkBox.handleSelectAll(checkBox.ids);
            } else {
                checkBox.handleUnSelectAll();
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
