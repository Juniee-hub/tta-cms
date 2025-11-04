import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { PlusIcon } from '@radix-ui/react-icons';

interface Props {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    onClickCreate?: () => void;
}

const BottomSection = ({ totalCount, totalPages, currentPage, onPageChange, renderCount, onClickCreate }: Props) => {
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3" />
            <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            {onClickCreate && (
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} onClick={onClickCreate}>
                    신규 등록
                </Button>
            )}
        </section>
    );
};

export default BottomSection;
