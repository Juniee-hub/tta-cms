// 등록
interface CreateFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: "button" | "submit";
}

const CreateFormButton = ({ onClick, text = "등록", type = "submit" }: CreateFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="btn btn-primary"
        >
            <span>{text}</span>
        </button>
    );
};

// 수정
interface UpdateFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: "button" | "submit";
}

const UpdateFormButton = ({ onClick, text = "수정", type = "submit" }: UpdateFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="btn btn-primary"
        >
            <span>{text}</span>
        </button>
    );
};

// 삭제
interface DeleteFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: "button" | "submit";
}

const DeleteFormButton = ({ onClick, text = "삭제", type = "button" }: DeleteFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick} 
            className="btn btn-danger"
        >
            <span>{text}</span>
        </button>
    );
};

// 목록
interface ListFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: "button" | "submit";
}

const ListFormButton = ({ onClick, text = "목록", type = "button" }: ListFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="btn btn-outline-dark"
        >
            <span>{text}</span>
        </button>
    );
};

export { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton };
