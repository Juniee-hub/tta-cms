import IconX from '@/components/icon/icon-x';

interface ModalTitleProps {
    title: string;
    className?: string;
}

export const ModalTitle = ({ title, className = 'text-heading-md font-bold mb-4 md:mb-6' }: ModalTitleProps) => {
    return <h2 className={className}>{title}</h2>;
};

interface ModalCloseButtonProps {
    className?: string;
    handleCloseModal: () => void;
}

export const ModalCloseButton = ({ className = 'flex w-full justify-end mb-4', handleCloseModal }: ModalCloseButtonProps) => {
    return (
        <div className={className}>
            <button type="button" onClick={handleCloseModal} className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4">
                <IconX />
            </button>
        </div>
    );
};
