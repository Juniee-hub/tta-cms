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
    keyName?: string;
    checkBox?: {
        ids: string[];
        selectedRows: string[];
        handleSelectAll: (id: string[]) => void;
        handleUnSelectAll: () => void;
    };
}

const BlueHeadTableCell = ({ children, width, imageIcon, rowSpan, colSpan, className, keyName, checkBox }: Props) => {
    const isLineBreak = children?.toString().includes('\n');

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
            <th className={`${width} border-r border-[#E6E8EA] bg-[#ECF2FE] px-5 text-[15px] font-bold text-[#052561] last:border-r-0 ${className}`} rowSpan={rowSpan} colSpan={colSpan}>
                <div className={`${isLineBreak ? 'whitespace-pre-line' : ''} flex items-center justify-center gap-2`}>
                    {checkBox && <CheckBox isSelected={isAllSelected} onChange={handleAll} />}
                    {children}
                    {imageIcon && <Image src={imageIcon} alt="icon" width={20} height={20} />}
                </div>
            </th>
        );
    } else {
        return (
            <th className={`${width} border-r border-[#E6E8EA] bg-[#ECF2FE] px-5 text-[15px] font-bold text-[#052561] last:border-r-0 ${className}`} rowSpan={rowSpan} colSpan={colSpan}>
                <div className={`${isLineBreak ? 'whitespace-pre-line' : ''} flex items-center justify-center gap-2`}>
                    {children}
                    {imageIcon && <Image src={imageIcon} alt="icon" width={20} height={20} />}
                </div>
            </th>
        );
    }
};

export default BlueHeadTableCell;
