'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { Empty } from 'antd';
import { usePathname, useRouter } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const router = useRouter();
    const path = usePathname();
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60" />
            {totalCount > 0 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {totalCount < 1 && <Empty />}
            <div className="flex gap-3">
                <div className="w-[120px]" />
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${path}/create`}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
