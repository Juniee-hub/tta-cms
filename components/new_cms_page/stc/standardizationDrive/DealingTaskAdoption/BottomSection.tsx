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
    const handleNotAdopted = () => {
        if (selectedRows.length > 0) {
            setIsNotAdoptModalOpen(true);
            //TODO: - 선택된 데이터에 대한 상태값 ‘채택불가’ 변경
        }
    };
    const handleAdopt = () => {
        if (selectedRows.length > 0) {
            setIsAdoptModalOpen(true);
            //TODO: 과제채택처리 팝업 표출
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
                    <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={handleNotAdopted}>
                        채택불가
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={handleAdopt}>
                        과제채택
                    </Button>
                </div>
            </section>
            {isAdoptModalOpen && <AdoptModal onClose={setIsAdoptModalOpen} />}
            {isNotAdoptModalOpen && <NotAdoptModal onClose={setIsNotAdoptModalOpen} />}
        </>
    );
};

export default BottomSection;
