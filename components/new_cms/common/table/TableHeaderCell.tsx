interface Props {
    width: string;
    children?: React.ReactNode;
}

const TableHeaderCell = ({ children, width }: Props) => {
    return <th className={`${width} items-center border-r border-[#E6E8EA] bg-[#ECF2FE] px-5 text-[15px] font-bold text-[#052561] last:border-r-0`}>{children}</th>;
};

export default TableHeaderCell;
