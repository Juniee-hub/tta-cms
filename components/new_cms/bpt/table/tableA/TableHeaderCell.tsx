interface Props {
    width: string;
    colSpan?: number;
    children?: React.ReactNode;
}

const TableHeaderCell = ({ children, width, colSpan }: Props) => {
    return (
        <th className={`${width} flex h-[44px] items-center justify-center gap-1.5 self-stretch border border-solid border-[#e6e8ea] bg-white px-5`} colSpan={colSpan}>
            {children}
        </th>
    );
};

export default TableHeaderCell;
