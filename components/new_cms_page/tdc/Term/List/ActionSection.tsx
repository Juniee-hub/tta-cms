import Button from '@/components/ui/new-cms/Button';
import { ButtonVariantType } from '@/lib/buttonClass';

interface Props {
    selectedRows: string[];
    setIsComparisonModalOpen?: (isOpen: boolean) => void;
    setIsHistoryModalOpen?: (isOpen: boolean) => void;
    setCompareTermNumbers: (setCompareTermNumbers: string[]) => void;
}

const ActionSection = ({ selectedRows, setIsComparisonModalOpen, setIsHistoryModalOpen, setCompareTermNumbers }: Props) => {
    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);

        //TODO: 기능 추가 시 사용
        if (confirm) {
            return;
        }

        return;
    };

    const actions = [
        {
            label: '비교',
            variant: 'blue',
            onClick: () => {
                if (selectedRows.length === 2) {
                    setIsComparisonModalOpen?.(true);
                    setCompareTermNumbers(selectedRows);
                }
                return;
            },
        },
        {
            label: '삭제',
            variant: 'red',
            onClick: () => {
                onConfirm('선택한 용어를 삭제 상태로 변경하시겠습니까?');
            },
        },
        {
            label: '이력조회',
            variant: 'blue',
            onClick: () => {
                if (selectedRows.length === 1) {
                    setIsHistoryModalOpen?.(true);
                }
                return;
            },
        },
        {
            label: 'DB삭제',
            variant: 'red',
            onClick: () => {
                onConfirm('선택한 용어를 삭제하시겠습니까?');
            },
        },
        {
            label: '조회내역 전체삭제',
            variant: 'red',
            onClick: () => {
                onConfirm('조회된 용어 전체를 삭제하시겠습니까?');
            },
        },
    ];
    return (
        <section className="flex gap-3">
            {actions.map((action) => (
                <Button
                    key={action.label}
                    width={action.label === '조회내역 전체삭제' ? 'w-[155px]' : 'w-[120px]'}
                    variant={action.variant as ButtonVariantType}
                    fontWeight="bold"
                    onClick={action.onClick}
                >
                    {action.label}
                </Button>
            ))}
        </section>
    );
};

export default ActionSection;
