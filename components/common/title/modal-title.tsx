interface ModalTitleProps {
    title: string;
    className?: string;
}

export const ModalTitle = ({ title, className = 'text-xl font-semibold' }: ModalTitleProps) => {
    return <h2 className={className}>{title}</h2>;
};