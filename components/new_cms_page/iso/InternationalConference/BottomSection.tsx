import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    id?: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex justify-between self-stretch">
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-[10px]">
                <Button width="w-[120px]" fontWeight="bold">
                    국제 회의 일정
                </Button>
                <Button width="w-[130px]" fontWeight="bold" variant="deepBlue">
                    국제 표준화 위원회
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.INTERNATIONAL_CONFERENCE_CREATE}`}>
                    일정 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
