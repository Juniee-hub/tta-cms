import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Pagination from '@/components/new_cms/common/Pagination';
import { PlusIcon } from '@radix-ui/react-icons';
import { FFW } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    onSortSave: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, onSortSave }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
                <Button width="w-[120px]" className="border-none" />
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={onSortSave}>
                    정렬저장
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${FFW.FORUM_BOARD}/create`}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
