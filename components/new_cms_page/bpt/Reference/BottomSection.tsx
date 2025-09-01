'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { Empty } from 'antd';
import { usePathname, useRouter } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    totalItems: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, totalItems }: Props) => {
    const router = useRouter();
    const path = usePathname();
    const onDeleteRow = () => {};
    const onRegisterNew = () => {
        router.push(`${path}/form`);
    };
    return (
        <div className={'flex flex-col'}>
            <section className="mt-[34px] flex items-center justify-center self-stretch">
                {totalItems > 1 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}

                {totalItems < 1 && <Empty description={'결과가 없습니다.'} className={'w-full'} />}
            </section>
            <section className="mt-[34px] flex items-center justify-end self-stretch">
                <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onRegisterNew}>
                    신규등록
                </Button>
            </section>
        </div>
    );
};

export default BottomSection;
