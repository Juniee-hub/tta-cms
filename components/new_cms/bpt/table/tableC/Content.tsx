interface Props {
    text: string;
}
const Content = ({ text }: Props) => {
    return <p className="text-[15px] font-medium text-[#1e2124]">{text}</p>;
};

export default Content;
