import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { ButtonVariantType } from '@/lib/buttonClass';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows }: Props) => {
    const actions = {
        discover: {
            label: '선택 발굴',
            onClick: () => {
                onConfirm('선택한 용어를 제안 상태로 변경하시겠습니까?');
            },
            variant: 'default',
        },
        delete: {
            label: '선택 삭제',
            onClick: () => {
                onConfirm('삭제하시겠습니까?');
            },
            variant: 'red',
        },
    };
    const onConfirm = (message: string) => {
        if (!selectedRows.length) {
            return;
        }

        const confirm = window.confirm(message);

        //TODO: 발굴 및 삭제 기능 추가 시 사용
        if (confirm) {
            return;
        }

        return;
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                {Object.entries(actions).map(([key, action]) => (
                    <Button key={key} width="w-[120px]" fontWeight="bold" variant={action.variant as ButtonVariantType} onClick={action.onClick}>
                        {action.label}
                    </Button>
                ))}
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="w-60" />
        </section>
    );
};

export default BottomSection;
