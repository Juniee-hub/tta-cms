import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { TDC } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setIsListAllModalOpen: (isOpen: boolean) => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setIsListAllModalOpen }: Props) => {
    const router = useRouter();
    const onConfirm = (message: string) => {
        if (!selectedRows.length) return;

        const confirm = window.confirm(message);

        if (confirm) {
            return;
        }

        return;
    };

    const actions = {
        delete: {
            onClick: () => {
                onConfirm('선택한 코드를 삭제하시겠습니까?');
            },
        },
        sort: {
            onClick: () => {
                return;
            },
        },
        create: {
            onClick: () => {
                router.push(TDC.SETTINGS.TERM_SUB_CATEGORY_CREATE);
                return;
            },
        },
        listAll: {
            onClick: () => {
                setIsListAllModalOpen(true);
                return;
            },
        },
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-96">
                <Button width="w-[120px]" fontWeight="bold" onClick={actions.listAll.onClick}>
                    전체조회
                </Button>
            </div>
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
