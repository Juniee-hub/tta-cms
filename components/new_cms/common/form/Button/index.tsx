interface Props {
    text: string;
    color: string;
    bg: string;
    width: string;
    height: string;
    border?: string;
    onClick?: () => void;
}
const Button = ({ text, color, bg, width, height, border, onClick }: Props) => {
    return (
        <button className={`${width} ${height} ${bg} ${border} flex h-10 items-center justify-center gap-3 whitespace-nowrap rounded-[5px] px-5`} onClick={onClick}>
            <p className={`${color} text-center text-[15px] font-bold leading-[10%]`}> {text}</p>
        </button>
    );
};

export default Button;
