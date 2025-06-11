interface Props {
    title: string;
}

const TableEHeaderCell = ({ title }: Props) => {
    return (
        <div className="flex h-[44px] grow items-center  bg-[#ecf2fe] px-6 py-2.5">
            <p className="text-[15px] font-semibold  text-[#052561]">{title}</p>
        </div>
    );
};

export default TableEHeaderCell;
