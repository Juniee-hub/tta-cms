import IconArrowBackward from "@/components/icon/icon-arrow-backward";
import { IconSelector } from '@/components/common/icon/icon-selector';
import IconDownload from '@/components/icon/icon-download';

// 등록
interface CreateFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const CreateFormButton = ({ onClick, text = '등록', type = 'submit', disabled = false, className = 'tta-btn tta-btn--md tta-btn-primary' }: CreateFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 수정
interface UpdateFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const UpdateFormButton = ({ onClick, text = '수정', type = 'submit', disabled = false, className = 'tta-btn tta-btn--md tta-btn-primary' }: UpdateFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 2순위버튼
interface SecondaryFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const SecondaryFormButton = ({ onClick, text = '미리보기', type = 'submit', disabled = false, className = 'tta-btn tta-btn--md tta-btn-secondary' }: SecondaryFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 삭제
interface DeleteFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const DeleteFormButton = ({ onClick, text = '삭제', type = 'button', disabled = false, className = 'tta-btn tta-btn--md tta-btn-delete' }: DeleteFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 목록
interface ListFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const ListFormButton = ({ onClick, text = '목록', type = 'button', disabled = false, className = 'tta-btn tta-btn--md tta-btn-tertiary' }: ListFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

interface PreviouslyButtonProps {
    text: string;
    className?: string;
    onClick: () => void;
}

// 이전으로
const PreviouslyButton = ({ text, onClick, className = 'tta-btn tta-btn--md tta-btn-tertiary' }: PreviouslyButtonProps) => {
    return (
        <button className={`${className}`} onClick={onClick}>
            <IconArrowBackward />
            <span>{text}</span>
        </button>
    );
};

interface PreviewButtonProps {
    text: string;
    className?: string;
    onClick: () => void;
}

const PreviewButton = ({ text, onClick, className = 'tta-btn tta-btn--md tta-btn-secondary' }: PreviewButtonProps) => {
    return (
        <button className={`${className}`} onClick={onClick}>
            <span>{text}</span>
        </button>
    );
};


// 조회
interface SearchFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const SearchFormButton = ({ onClick, text = '조회', type = 'button', disabled = false, className = 'tta-btn tta-btn--md tta-btn-primary' }: SearchFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 다운로드
interface DownloadFormButtonProps {
    onClick?: () => void;
    text?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    className?: string;
}

const DownloadFormButton = ({ onClick, text = '다운로드', type = 'button', disabled = false, className = 'tta-btn tta-btn--md tta-btn-primary' }: DownloadFormButtonProps) => {
    return (
        <button type={type} onClick={onClick} className={className} disabled={disabled}>
            <span>{text}</span>
        </button>
    );
};

// 통계표 버튼
interface StatisticsTableButtonProps {
    text: string;
    className?: string;
    onClick: () => void;
    show: boolean;
}

const StatisticsTableButton = ({ text, onClick, className = 'tta-btn tta-btn--md tta-btn-tertiary', show = true }: StatisticsTableButtonProps) => {
    return (
        <button className={`${className}`} onClick={onClick}>
            <span>{text} {show ? '접기' : '펼치기'}</span>
        </button>
    );
};

// 통계 차트 버튼
interface StatisticsChartButtonProps {
    text: string;
    className?: string;
    onClick: () => void;
    show: boolean;
}

const StatisticsChartButton = ({ text, onClick, className = 'tta-btn tta-btn--md tta-btn-tertiary', show = true }: StatisticsChartButtonProps) => {
    return (
        <button className={`${className}`} onClick={onClick}>
            <span>{text} {show ? '접기' : '펼치기'}</span>
        </button>
    );
};

// PDF뷰어, 다운로드 버튼 통일
interface PDFViewer_Download_ButtonProps {
    className?: string;
    onClick: () => void;
    type?: 'viewer' | 'download';
}

export const PDFViewer_Download_Button = ({ onClick, type = 'viewer' }: PDFViewer_Download_ButtonProps) => {
    return (
        <div
            onClick={onClick}
            className="cursor-pointer"
        >
            {type === 'viewer' ? (
                <IconSelector filename={`.pdf`} height={21} width={21}/>
            ) : (
                <IconDownload />
            )}
        </div>
    );
};


export { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton, SecondaryFormButton, PreviouslyButton, PreviewButton, SearchFormButton, StatisticsTableButton, StatisticsChartButton, DownloadFormButton };