
// 수정 버튼
interface UnderlineButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
}

const UnderlineButton = ({ onClick, text = "수정", className = "w-full text-center text-blue-500 underline" }: UnderlineButtonProps) => {
    return (
        <div className="mb-2 flex items-center justify-end">
            <button 
                onClick={onClick} 
                className={className}
            >
                <span>{text}</span>
            </button>
        </div>
    );
};


// 수정 버튼
interface EditButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
}

const EditButton = ({ onClick, text = "수정", className = "mt-2 flex gap-2 rounded-md border btn-primary px-4 py-2 text-white" }: EditButtonProps) => {
    return (
        <div className="mb-2 flex items-center justify-end">
            <button 
                onClick={onClick} 
                className={className}
            >
                <span>{text}</span>
            </button>
        </div>
    );
};


// 삭제 버튼
interface DeleteButtonProps {
    onClick: () => void;
    className?: string;
    text?: string;
}

const DeleteButton = ({ onClick, text = "삭제", className = "mt-2 flex gap-2 rounded-md border btn-danger px-4 py-2 text-white" }: DeleteButtonProps) => {
    return (
        <div className="mb-2 flex items-center justify-end">
            <button 
                onClick={onClick} 
                className={className}
            >
                <span>{text}</span>
            </button>
        </div>
    );
};


export { UnderlineButton, DeleteButton, EditButton };
