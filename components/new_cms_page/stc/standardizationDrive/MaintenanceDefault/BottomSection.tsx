'use client';

import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    handleSelectAll: (ids: string[]) => void;
    handleUnSelectAll: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    function handleMaintenanceTarget() {
        if (window.confirm('선택한 대상을 유지보수 대상으로 선정하시겠습니까?')) {
            if (window.confirm('선택된 데이터 상태값 유지보수 대상선정으로 변경하시겠습니까?')) {
                //TODO: 상태값 변경
            }
        }
    }

    return (
        <>
            <section className={cn(styles.ctn)}>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className="absolute right-0">
                    <Button variant="navy" width="w-[130px]" onClick={handleMaintenanceTarget} fontWeight="bold">
                        유지보수 대상선정
                    </Button>
                </div>
            </section>
        </>
    );
};

export default BottomSection;
