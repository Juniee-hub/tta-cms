import IconPlus from '@/components/icon/icon-plus';

interface RegisterButtonProps {
    onClick: () => void;
    text?: string;
}

const RegisterButton = ({ onClick, text = "등록" }: RegisterButtonProps) => {
    return (
        <div className="mb-4 flex items-center justify-end">
            <button 
                onClick={onClick} 
                className="mt-4 flex gap-2 rounded-md border btn-primary px-4 py-2 text-white"
            >
                <IconPlus />
                <span>{text}</span>
            </button>
        </div>
    );
};

export default RegisterButton;