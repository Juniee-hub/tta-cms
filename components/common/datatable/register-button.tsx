import IconPlus from '@/components/icon/icon-plus';

interface RegisterButtonProps {
    onClick: () => void;
    text?: string;
    className?: string;
}

const RegisterButton = ({ onClick, text = '등록', className = "flex items-center justify-end" }: RegisterButtonProps) => {
    return (
        <div className={className}>
            <button onClick={onClick} className="tta-btn tta-btn-primary tta-btn--md">
                <IconPlus />
                <span>{text}</span>
            </button>
        </div>
    );
};

export default RegisterButton;
