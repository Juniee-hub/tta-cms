interface Props {
    text: string;
    width?: string;
}
const Label = ({ text, width }: Props) => {
    return <p className={`${width} whitespace-nowrap text-[15px] font-bold leading-[10%] text-[#222222]`}>{text}</p>;
};

export default Label;
