import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const router = useRouter();
    const onClickRegisterButton = () => {
        router.push('/apps/STC/dataYard/documentForm/register');
    };

    return (
        <BottomContainer
            variant="pagination"
            pagination={{
                pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                left: <></>,
                right: (
                    <>
                        <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onClickRegisterButton}>
                            등록
                        </Button>
                    </>
                ),
            }}
        />
    );
};

export default BottomSection;
