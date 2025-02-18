// 파일 선택
interface FileAttachmentButtonProps {
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
    text?: string;
}

const FileAttachmentButton = ({ onClick, text = "파일 선택" }: FileAttachmentButtonProps) => {
    return (
        <button
            type="button"
            onClick={onClick} 
            className="btn btn-info shrink-0 rounded-md"
        >
            <span>{text}</span>
        </button>
    );
};

//파일 변경
interface FileChangeButtonProps {
    onClick: () => void;
    text?: string;
}

const FileChangeButton = ({ onClick, text = "파일 변경" }: FileChangeButtonProps) => {
    return (
        <button
            type="button"
            onClick={onClick} 
            className="btn btn-info shrink-0 rounded-md"
        >
            <span>{text}</span>
        </button>
    );
};

// 파일 삭제
interface FileDeleteButtonProps {
    onClick: () => void;
    text?: string;
}

const FileDeleteButton = ({ onClick, text = "파일 삭제" }: FileDeleteButtonProps) => {
    return (
        <button
            type="button"
            onClick={onClick} 
            className="btn btn-danger shrink-0 rounded-md"
        >
            <span>{text}</span>
        </button>
    );
};

export { FileAttachmentButton, FileChangeButton, FileDeleteButton };