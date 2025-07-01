interface Props {
    text: string;
    icon?: React.ReactNode;
    onClick?: () => void;
}

const ButtonA = ({ text, icon, onClick }: Props) => {
    return (
        <div className="flex h-[44px] items-center justify-center gap-1 self-stretch rounded-[5px] border border-solid border-[#cdd1d0] bg-white px-5" onClick={onClick && onClick}>
            {icon && icon}
            <p className="text-center text-[15px] font-bold leading-[10%] text-[#1e2124]">{text}</p>
        </div>
    );
};

export default ButtonA;
