import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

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
    const router = useRouter();
    const handleDraftWriting = () => {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터에 대한 상태값 초안작성중 지정 기능(모든 이력 남김)
        }
    };
    const handleRegiser = () => {
        router.push('/stc/standardizationDrive/collectiveProcessing/register');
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
                    <Button width="w-[140px]" fontWeight="bold" variant="bgBlue" onClick={handleDraftWriting}>
                        초안작성중
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={handleRegiser}>
                        의견수렴등록
                    </Button>
                </div>
            </section>
        </>
    );
};

export default BottomSection;
