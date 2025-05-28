interface Props {
    content: string;
}

const TableErowCell = ({ content }: Props) => {
    return (
        <div className="flex h-[44px] grow border-solid border-[#e6e8ea] bg-white pb-2.5 pl-6 pt-2.5">
            <p className="text-[15px] font-normal text-[#1e2124]">{content}</p>
        </div>
    );
};

export default TableErowCell;
