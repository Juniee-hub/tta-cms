interface Props {
    title: string;
}
const TitleCellD = ({ title }: Props) => {
    return (
        <div className="flex w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
            <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">{title}</p>
        </div>
    );
};

export default TitleCellD;
