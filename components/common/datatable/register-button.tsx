import IconPlus from '@/components/icon/icon-plus';

interface RegisterButtonProps {
    onClick: () => void;
    text?: string;
    className?: string;
    disabled?: boolean;
}

const RegisterButton = ({ onClick, text = '등록', className = "flex items-center justify-end", disabled = false }: RegisterButtonProps) => {
    return (
        <div className={className}>
            <button onClick={onClick} className={`tta-btn tta-btn-primary tta-btn--md`} disabled={disabled}>
                <IconPlus />
                <span>{text}</span>
            </button>
        </div>
    );
};

export default RegisterButton;
