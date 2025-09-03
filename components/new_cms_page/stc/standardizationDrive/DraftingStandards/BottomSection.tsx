import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import AdoptModal from '@/components/new_cms/stc/modal/AdoptModal';
import NotAdoptModal from '@/components/new_cms/stc/modal/NotAdoptModal';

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

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, handleSelectAll, handleUnSelectAll, renderCount }: Props) => {
    const [isAdoptModalOpen, setIsAdoptModalOpen] = useState(false);
    const [isNotAdoptModalOpen, setIsNotAdoptModalOpen] = useState(false);
    const handleConsider = () => {
        if (selectedRows.length > 0) {
            //TODO: 운영위 심의 이벤트 추가
        }
    };
    const handleDone = () => {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터에 대한 상태값 초안작성완료 지정 기능
        }
    };
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    return (
        <>
            <section className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn, 'left-0')}>
                    <Button
                        width="w-[140px]"
                        fontWeight="bold"
                        variant="blue"
                        onClick={() => {
                            handleSelectAll(ids);
                        }}
                    >
                        전체선택
                    </Button>
                    <Button
                        width="w-[140px]"
                        fontWeight="bold"
                        variant="default"
                        onClick={() => {
                            handleUnSelectAll();
                        }}
                    >
                        선택해제
                    </Button>
                </div>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className={cn(styles.innerCtn, 'right-0')}>
                    <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={handleConsider}>
                        운영위심의
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={handleDone}>
                        초안작성완료
                    </Button>
                </div>
            </section>
            {isAdoptModalOpen && <AdoptModal onClose={setIsAdoptModalOpen} />}
            {isNotAdoptModalOpen && <NotAdoptModal onClose={setIsNotAdoptModalOpen} />}
        </>
    );
};

export default BottomSection;
