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
    isShow: boolean;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, isShow }: Props) => {
    const router = useRouter();
    const path = usePathname();
    const onDeleteSelected = () => {
        //console.log(onDeleteSelected);
    };
    const onMoveRegister = () => {
        router.push(`${path}/detail`);
    };
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <Button className={'invisible'} width="w-[120px]" fontWeight="bold" variant="red" onClick={onDeleteSelected}>
                선택 삭제
            </Button>
            {isShow && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {!isShow && <Empty />}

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
