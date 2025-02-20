// 등록
interface CreateFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: "button" | "submit";
    disabled?: boolean;
}

const CreateFormButton = ({ onClick, text = "등록", type = "submit", disabled = false }: CreateFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="btn btn-primary"
            disabled={disabled}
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
    disabled?: boolean;
}

const UpdateFormButton = ({ onClick, text = "수정", type = "submit", disabled = false }: UpdateFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="btn btn-primary"
            disabled={disabled}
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

const DeleteFormButton = ({ onClick, text = "삭제", type = "button", disabled = false }: DeleteFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick} 
            className="btn btn-danger"
            disabled={disabled}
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
    disabled?: boolean;
}

const ListFormButton = ({ onClick, text = "목록", type = "button", disabled = false }: ListFormButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="btn btn-outline-dark"
            disabled={disabled}
        >
            <span>{text}</span>
        </button>
    );
};

export { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton };
