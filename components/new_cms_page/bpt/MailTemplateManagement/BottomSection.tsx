'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const router = useRouter();
    const onDeleteSelected = () => {
        //TODO: 삭제 이벤트 추가
    };
    const onMoveRegister = () => {
        router.push('/bpt/mail/template-management/register');
    };
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={onDeleteSelected}>
                선택 삭제
            </Button>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <Button
                width="w-[120px]"
                fontWeight="bold"
                variant="navy"
                onClick={() => {
                    onMoveRegister();
                }}
            >
                신규등록
            </Button>
        </section>
    );
};

export default BottomSection;
