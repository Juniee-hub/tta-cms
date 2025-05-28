interface Props {
    text: string;
    width?: string;
}
const Label = ({ text, width }: Props) => {
    return <p className={`${width} text-[15px] font-medium  text-[#1e2124]`}>{text}</p>;
};

export default Label;
