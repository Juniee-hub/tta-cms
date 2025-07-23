'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { Empty } from 'antd';
import { usePathname } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const usePath = usePathname();
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60" />
            {totalCount > 0 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {totalCount <= 0 && <Empty description={'데이터가 없습니다'} />}

            <div className="flex gap-3">
                <div className="w-[120px]" />
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${usePath}/create`}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
