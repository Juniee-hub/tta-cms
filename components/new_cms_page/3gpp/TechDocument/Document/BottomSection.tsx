import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Pagination from '@/components/new_cms/common/Pagination';
import { PlusIcon } from '@radix-ui/react-icons';
import { THREE_GPP } from '@/constants/routes';

interface Props {
    totalCount?: number;
    currentPage?: number;
    onPageChange?: (page: number) => void;
    renderCount?: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const isPagination = totalCount && currentPage && onPageChange && renderCount;

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
                <Button width="w-[120px]" className="border-none" />
            </div>
            {isPagination && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${THREE_GPP.TECH_DOCUMENT.DOCUMENT}/create`}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
