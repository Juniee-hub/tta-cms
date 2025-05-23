interface Props {
    title: string;
}

const TableHeaderCell = ({ title }: Props) => {
    return (
        <th className="flex h-[60px] w-[114px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
            <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">{title}</p>
        </th>
    );
};

export default TableHeaderCell;
