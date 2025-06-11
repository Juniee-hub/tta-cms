interface Props {
    text: string;
    width?: string;
}

const GrayLabel = ({ text, width }: Props) => {
    return (
        <div className={`${width ? width : `w-[104px] min-w-[104px]`} flex h-[44px]  items-center bg-[#f4f5f6] px-6 py-2.5`}>
            <p className="text-[15px] font-semibold leading-[10%] text-[#052561]">{text}</p>
        </div>
    );
};

export default GrayLabel;
