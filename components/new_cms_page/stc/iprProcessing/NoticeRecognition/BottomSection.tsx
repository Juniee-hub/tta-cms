'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { cn } from '@/lib/utils';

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

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, renderCount }: Props) => {
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    function handleCheckRegister() {
        //TODO: 택된 데이터 접수확인을 통해 작성된 제안서/표준화과제/표준공고 의 IPR 유무 상태값이 N -> Y로 변경 후 관련된 제안서/표준화과제/표준공고 데이터는 IPR 확약서 미제출에서 확인 가능
    }

    return (
        <>
            <section className={cn(styles.ctn)}>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className="absolute right-0">
                    <Button width="w-[120px]" variant="navy" onClick={handleCheckRegister} fontWeight="bold">
                        접수확인
                    </Button>
                </div>
            </section>
        </>
    );
};

export default BottomSection;
