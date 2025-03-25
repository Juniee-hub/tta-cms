// 수정 버튼

interface UnderlineButtonProps {
    onClick: () => void;
    className?: string;
    text?: string | React.ReactNode;
    span_className?: string;
}

const UnderlineButton = ({ onClick, text = '수정', className = '', span_className = 'underline cursor-pointer text-blue-500 hover:text-blue-700' }: UnderlineButtonProps) => {
    return (
        <div onClick={onClick} className={className}>
            <span className={span_className}>{text}</span>
        </div>
    );
};


interface SecondaryButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
    disabled?: boolean;
}

const SecondaryButton = ({ onClick, text = '수정', className = 'tta-btn tta-btn--sm tta-btn-secondary', disabled = false }: SecondaryButtonProps) => {
    return (
        <button onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 수정 버튼
interface EditButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
    disabled?: boolean;
}

const EditButton = ({ onClick, text = '수정', className = 'tta-btn tta-btn--sm tta-btn-primary', disabled = false }: EditButtonProps) => {
    return (
        <button onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 삭제 버튼
interface DeleteButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
    disabled?: boolean;
}

const DeleteButton = ({ onClick, text = '삭제', className = 'tta-btn tta-btn--sm tta-btn-delete', disabled = false }: DeleteButtonProps) => {
    return (
        <button onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

export { UnderlineButton, DeleteButton, EditButton, SecondaryButton };
