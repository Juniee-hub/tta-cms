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


interface UnderlineButtonProps2 {
    onClick: () => void;
    className?: string;
    text?: string;
    span_className?: string;
}

const UnderlineButton2 = ({ onClick, text = '수정', className = 'tta-btn tta-btn--sm tta-btn-tertiary', span_className = '' }: UnderlineButtonProps2) => {
    return (
        <button onClick={onClick} className={className}>
            <span className={span_className}>{text}</span>
        </button>
    );
};

// 수정 버튼
interface EditButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
}

const EditButton = ({ onClick, text = '수정', className = 'tta-btn tta-btn--sm tta-btn-primary' }: EditButtonProps) => {
    return (
        <button onClick={onClick} className={className}>
            <span>{text}</span>
        </button>
    );
};

// 삭제 버튼
interface DeleteButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
}

const DeleteButton = ({ onClick, text = '삭제', className = 'tta-btn tta-btn--sm tta-btn-delete' }: DeleteButtonProps) => {
    return (
        <button onClick={onClick} className={className}>
            <span>{text}</span>
        </button>
    );
};

export { UnderlineButton, DeleteButton, EditButton };
