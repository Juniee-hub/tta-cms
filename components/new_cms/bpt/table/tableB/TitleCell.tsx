interface Props {
    title: string;
}
const TitleCell = ({ title }: Props) => {
    return (
        <div className="flex items-center p-4 font-medium bg-gray-50">
            <p className="whitespace-pre-line text-[15px] font-semibold  text-[#131416] ">{title}</p>
        </div>
    );
};

export default TitleCell;
