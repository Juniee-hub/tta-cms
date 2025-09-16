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

const BottomSection = ({ totalCount, currentPage, onPageChange, handleSelectAll, ids, handleUnSelectAll, renderCount }: Props) => {
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    function handleSendReviewResult() {
        //TODO: 선택된 데이터 검토결과 제출
    }

    return (
        <>
            <section className={cn(styles.ctn)}>
                <div className="absolute left-0 flex gap-[10px]">
                    <Button
                        variant="default"
                        width="w-[120px]"
                        onClick={() => {
                            handleSelectAll(ids);
                        }}
                        fontWeight="bold"
                    >
                        전체선택
                    </Button>
                    <Button
                        variant="blue"
                        width="w-[120px]"
                        onClick={() => {
                            handleUnSelectAll();
                        }}
                        fontWeight="bold"
                    >
                        선택해제
                    </Button>
                </div>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className="absolute right-0">
                    <Button variant="navy" width="w-[120px]" onClick={handleSendReviewResult} fontWeight="bold">
                        검토결과제출
                    </Button>
                </div>
            </section>
        </>
    );
};

export default BottomSection;
