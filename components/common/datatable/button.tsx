import IconTrash from '@/components/icon/icon-trash';
import IconPencil from '@/components/icon/icon-pencil';


// 수정 버튼
interface EditButtonProps {
    onClick: () => void;
    text?: string;
}

const EditButton = ({ onClick, text = "수정" }: EditButtonProps) => {
    return (
        <div className="mb-2 flex items-center justify-end">
            <button 
                onClick={onClick} 
                className="mt-2 flex gap-2 rounded-md border btn-primary px-4 py-2 text-white"
            >
                {/* <IconPencil /> */}
                <span>{text}</span>
            </button>
        </div>
    );
};


// 삭제 버튼
interface DeleteButtonProps {
    onClick: () => void;
    text?: string;
}

const DeleteButton = ({ onClick, text = "삭제" }: DeleteButtonProps) => {
    return (
        <div className="mb-2 flex items-center justify-end">
            <button 
                onClick={onClick} 
                className="mt-2 flex gap-2 rounded-md border btn-danger px-4 py-2 text-white"
                >
                {/* <IconTrash /> */}
                <span>{text}</span>
            </button>
        </div>
    );
};


export { DeleteButton, EditButton };
