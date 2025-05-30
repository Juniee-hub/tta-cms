interface Props {
    text: string;
    width?: string;
    className?: string;
}
const Label = ({ text, width, className }: Props) => {
    return <p className={`${width} ${className} text-[15px] font-medium  text-[#1e2124]`}>{text}</p>;
};

export default Label;
