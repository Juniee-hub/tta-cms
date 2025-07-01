interface Props {
    text: string;
}

const Label = ({ text }: Props) => {
    return <p className="w-[52px] text-[15px] font-semibold text-[#052561]">{text}</p>;
};

export default Label;
