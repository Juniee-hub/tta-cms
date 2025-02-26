import IconPlus from '@/components/icon/icon-plus';

interface RegisterButtonProps {
    onClick: () => void;
    text?: string;
}

const RegisterButton = ({ onClick, text = '등록' }: RegisterButtonProps) => {
    return (
        <div className="mb-4 flex items-center justify-end">
            <button onClick={onClick} className="tta-btn tta-btn-primary tta-btn--md">
                <IconPlus />
                <span>{text}</span>
            </button>
        </div>
    );
};

export default RegisterButton;
