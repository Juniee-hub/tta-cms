import Pagination from '@/components/new_cms/common/Pagination';
import { TDC } from '@/constants/routes';
import LinkButton from '@/components/ui/new-cms/LinkButton';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" href={TDC.AUTHORS_USAGE.AUTHORS_CREATE}>
                등록
            </LinkButton>
        </section>
    );
};

export default BottomSection;
