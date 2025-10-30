import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    pageSize: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, pageSize }: Props) => {
    const totalPages = Math.ceil(totalCount / pageSize);
    
    return (
        <section className="mt-[34px] flex justify-between self-stretch">      
            <div className="w-96" />
            <Pagination 
                totalPage={totalPages} 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={renderCount} 
            />
            <div className="flex gap-[10px]">
                <LinkButton 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    leftIcon={<PlusIcon className="size-5" />} 
                    href={`${ISO.DOMESTIC_CONFERENCE_CREATE}`}
                >
                    일정 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
