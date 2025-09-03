interface Props {
    children: React.ReactNode;
}

const ModalContent = ({ children }: Props) => {
    return (
        <div
            className="flex max-h-[80vh] flex-col gap-6 overflow-y-auto px-5 pb-6 pt-3
                       [&::-webkit-scrollbar-button]:hidden"
        >
            {children}
        </div>
    );
};

export default ModalContent;
