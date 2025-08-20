import LinkButton from '@/components/ui/new-cms/LinkButton';
import Pagination from '@/components/new_cms/common/Pagination';
import { PlusIcon } from '@radix-ui/react-icons';
import { usePathname } from 'next/navigation';
import { Empty } from 'antd';

interface Props {
    totalCount?: number;
    currentPage?: number;
    onPageChange?: (page: number) => void;
    renderCount?: number;
    isCalendarView?: boolean;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, isCalendarView }: Props) => {
    const path = usePathname();

    const isPagination = totalCount && currentPage && onPageChange && renderCount;

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60" />
            {!isCalendarView &&
                (isPagination ? <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} /> : <Empty description={'데이터가 없습니다'} />)}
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
