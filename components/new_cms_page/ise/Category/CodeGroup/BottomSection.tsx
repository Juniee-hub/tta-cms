import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISE } from '@/constants/routes';

interface Props {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, totalPages, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3" />
            <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={ISE.CATEGORY.CODE_GROUP_CREATE}>
                신규 등록
            </LinkButton>
        </section>
    );
};

export default BottomSection;
