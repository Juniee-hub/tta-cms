interface Props {
    title: string;
    className?: string;
}
const TitleCell = ({ title, className }: Props) => {
    return (
        <div className={`flex items-center bg-gray-50 p-4 font-medium ${className}`}>
            <p className="whitespace-pre-line text-[15px] font-semibold  text-[#131416] ">{title}</p>
        </div>
    );
};

export default TitleCell;
