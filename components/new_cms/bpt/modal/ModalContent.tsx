interface Props {
    children: React.ReactNode;
}

const ModalContent = ({ children }: Props) => {
    return <div className="flex flex-col gap-6 px-5 pt-3 pb-6">{children}</div>;
};

export default ModalContent;
