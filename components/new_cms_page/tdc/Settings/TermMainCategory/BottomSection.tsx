import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { usePathname, useRouter } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    onSortSave: () => void;
    onDelete: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, onSortSave, onDelete }: Props) => {
    const router = useRouter();
    const path = usePathname();
    const onConfirm = (message: string) => {
        if (!selectedRows.length) return;

        return window.confirm(message);
    };

    const actions = {
        delete: {
            onClick: () => {
                const confirmed = onConfirm('선택한 코드를 삭제하시겠습니까?');
                if (!confirmed) return;
                onDelete();
            },
        },
        sort: {
            onClick: () => {
                onSortSave();
                return;
            },
        },
        create: {
            onClick: () => {
                router.push(`${path}/create`);
                return;
            },
        },
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.delete.onClick}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.sort.onClick}>
                    정렬 저장
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.create.onClick}>
                    등록
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
