'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { usePathname } from 'next/navigation';

interface Props {
    totalCount?: number;
    currentPage?: number;
    onPageChange?: (page: number) => void;
    renderCount?: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const isPagination = totalCount && currentPage && onPageChange && renderCount;
    const path = usePathname();
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
                <Button width="w-[120px]" className="border-none" />
            </div>
            {isPagination && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${path}/create`}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
