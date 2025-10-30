import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" href={ISE.MAIL.SEND_FORM_MANAGEMENT_CREATE}>
                메일 폼 등록
            </LinkButton>
        </section>
    );
};

export default BottomSection;
