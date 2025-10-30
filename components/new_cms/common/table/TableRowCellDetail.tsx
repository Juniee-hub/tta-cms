interface Props {
    width: string;
    children: React.ReactNode;
    onClick?: () => void;
}

const TableRowCellDetail = ({ width, children, onClick }: Props) => {
    return (
        <td className={`${width} ${onClick ? 'cursor-pointer' : ''} h-auto items-center whitespace-pre break-words border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`} onClick={onClick}>
            {children}
        </td>
    );
};

export default TableRowCellDetail;
