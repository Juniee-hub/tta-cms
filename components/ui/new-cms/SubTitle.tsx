interface Props {
    children: React.ReactNode;
}

const SubTitle = ({ children }: Props) => {
    return <h2 className="mt-[20px] text-[18px] font-semibold  text-[#131416]">{children}</h2>;
};

export default SubTitle;
