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
    const onMoveRegister = () => {
        router.push('/mail/template-management/register');
    };
    return (
        <section className="mt-[34px] flex items-center justify-end gap-3 self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={() => {}}>
                취소
            </Button>

            <Button
                width="w-[140px]"
                fontWeight="bold"
                variant="navy"
                onClick={() => {
                    onMoveRegister();
                }}
            >
                등록
            </Button>
        </section>
    );
};

export default BottomSection;
