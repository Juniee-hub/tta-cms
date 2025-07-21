interface Props {
    width: string;
    children: React.ReactNode;
}

const TableRowCellDetail = ({ width, children }: Props) => {
    return <td className={`${width} h-auto items-center whitespace-pre break-words border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}>{children}</td>;
};

export default TableRowCellDetail;
