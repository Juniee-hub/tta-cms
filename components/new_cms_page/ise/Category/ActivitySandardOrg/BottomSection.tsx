import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { PlusIcon } from '@radix-ui/react-icons';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    onClickCreate: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, onClickCreate }: Props) => {
    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);
        if (confirm) {
            return;
        }
        return;
    };

    const actions = {
        saveOrder: () => {
            onConfirm('출력 순서를 변경하시겠습니까?');
        },
        create: () => {
            onClickCreate();
        },
    };

    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={actions.saveOrder}>
                    순서 저장
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} onClick={actions.create}>
                    신규 등록
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
