interface Props {
    width: string;
    children?: React.ReactNode;
}

const TableHeaderCell = ({ children, width }: Props) => {
    const widthStyles = {
        auto: 'flex flex-[1_0_0] justify-center',
        sm: 'w-[60px]',
        md: 'w-[180px]',
    };

    return <th className={`${widthStyles[width]} items-center border-r border-[#E6E8EA] bg-[#ECF2FE] px-5 text-[15px] font-bold text-[#052561] last:border-r-0`}>{children}</th>;
};

export default TableHeaderCell;
