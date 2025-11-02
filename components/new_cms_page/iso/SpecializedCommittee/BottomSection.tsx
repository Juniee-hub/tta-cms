import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';

interface Props {
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    totalCount: number;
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
                <Button width="w-[120px]" fontWeight="bold">
                    국제 의장단
                </Button>
                <Button width="w-[130px]" fontWeight="bold" variant="deepBlue">
                    국제 표준화 위원회
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.SPECIALIZED_COMMITTEE_CREATE}`}>
                    신규 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;