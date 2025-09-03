import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import DeleteModal from '@/components/new_cms/stc/modal/DeleteModal';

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
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleDelete = () => {
        if (selectedRows.length > 0) setIsModalOpen(true);
    };
    const handleRegister = () => {
        router.push('/stc/standardizationDrive/acceptanceAssignmentProposals/detail');
        //TODO: 선택된 데이터 과제제안검토처리를 위한 ‘접수’ 상태값으로 변경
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
                    <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={handleDelete}>
                        삭제
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={handleRegister}>
                        접수
                    </Button>
                </div>
            </section>
            {isModalOpen && <DeleteModal onClose={setIsModalOpen} selectedRows={selectedRows} />}
        </>
    );
};

export default BottomSection;
