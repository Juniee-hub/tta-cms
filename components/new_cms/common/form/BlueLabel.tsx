interface Props {
    text: string;
    width?: string;
}

const BlueLabel = ({ text, width }: Props) => {
    return (
        <div className={`${width ? width : `w-[104px] min-w-[104px]`} flex h-[44px]  items-center bg-[#ecf2fe] pl-[1.5rem]`}>
            <p className="text-[15px] font-semibold leading-[10%] text-[#052561]">{text}</p>
        </div>
    );
};

export default BlueLabel;
