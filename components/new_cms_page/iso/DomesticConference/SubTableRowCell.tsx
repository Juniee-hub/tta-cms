import Button from '@/components/ui/new-cms/Button';

interface Props {
    row: {
        [key: string]: string;
    };
    onClick?: () => void;
    onDelete?: () => void;
    onDownload?: () => void;
}

const SubTableRowCell = ({ row, onClick, onDelete, onDownload }: Props) => {
    const variantHandler = (key: string) => {
        switch (key) {
            case 'search':
                return (
                    <div className="cursor-pointer text-[#0B50D0] underline" style={{ textUnderlineOffset: '4px' }} onClick={onClick}>
                        찾기
                    </div>
                );
            case 'download':
                return (
                    <Button width="w-24" fontWeight="bold" onClick={onDownload}>
                        {row[key] || '다운로드'}
                    </Button>
                );
            case 'delete':
                return (
                    <Button width="w-14" variant="red" fontWeight="bold" onClick={onDelete}>
                        삭제
                    </Button>
                );
            default:
                return row[key];
        }
    };

    return (
        <tr>
            {Object.keys(row).map((key) => {
                return (
                    <td key={key} className="text-center">
                        {variantHandler(key)}
                    </td>
                );
            })}
        </tr>
    );
};

export default SubTableRowCell;
