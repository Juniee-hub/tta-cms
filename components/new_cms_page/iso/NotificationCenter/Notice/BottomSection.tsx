import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISO } from '@/constants/routes';
import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    pageSize: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, pageSize }: Props) => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} pageSize={pageSize} />
            <div className="flex gap-[10px]">
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" href={ISO.NOTIFICATION_CENTER.NOTICE_CREATE}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
