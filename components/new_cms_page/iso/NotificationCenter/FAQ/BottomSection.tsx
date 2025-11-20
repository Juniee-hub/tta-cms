'use client';

import { useRouter } from 'next/navigation';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const router = useRouter();

    const handleCreateClick = () => {
        router.push(ISO.NOTIFICATION_CENTER.FAQ_CREATE);
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-[10px]">
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleCreateClick}>
                    등록
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
