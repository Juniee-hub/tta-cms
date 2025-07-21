import Image from 'next/image';
interface Props {
    width: string;
    children?: React.ReactNode;
    imageIcon?: string;
    rowSpan?: number;
    colSpan?: number;
    className?: string;
}

const TableHeaderCell = ({ children, width, imageIcon, rowSpan, colSpan, className }: Props) => {
    const isLineBreak = children?.toString().includes('\n');
    return (
        <th className={`${width} border-r border-[#E6E8EA] bg-[#ECF2FE] px-5 text-[15px] font-bold text-[#052561] last:border-r-0 ${className}`} rowSpan={rowSpan} colSpan={colSpan}>
            <div className={`${isLineBreak ? 'whitespace-pre-line' : ''} flex items-center justify-center gap-2`}>
                {children}
                {imageIcon && <Image src={imageIcon} alt="icon" width={20} height={20} />}
            </div>
        </th>
    );
};

export default TableHeaderCell;
