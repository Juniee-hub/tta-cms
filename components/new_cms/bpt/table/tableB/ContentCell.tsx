interface Props {
    children: React.ReactNode;
}

const ContentCell = ({ children }: Props) => {
    return <div className="flex grow flex-col justify-center gap-3 border-solid border-[#cdd1d0] bg-white p-2.5">{children}</div>;
};

export default ContentCell;
