'use client';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import JoinTaskModal from '@/components/new_cms/stc/modal/JoinTaskModal';
import AbolishTaskModal from '@/components/new_cms/stc/modal/AbolishTaskModal';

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
    const [isJoinTaskModalOpen, setIsJoinTaskModalOpen] = useState(false);
    const [isAbolishTaskModal, setIsAbolishTaskModal] = useState(false);
    const router = useRouter();

    function handleAbolishTask() {
        if (selectedRows.length > 0) {
            setIsAbolishTaskModal(true);
            //TODO: - 선택된 표준 과제 데이터 과제 폐지 기능
            //- 상태값이 표준안심의 단계 일 때 가능
        }
    }
    function handleSeparateTask() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 표준 과제 데이터 과제 분리 기능
            //- 상태값이 표준안심의 단계 일 떄 가능
        }
    }
    function handleJoinTask() {
        if (selectedRows.length > 0) {
            setIsJoinTaskModalOpen(true);
            //TODO: - 선택된 데이터 과제 통합을 위한 팝업 생성 기능
            //- 상태값이 표준안심의 단계 일 때 가능
            //- 같은 과제 번호가 아닐 때는 오류 팝업 생성
        }
    }
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    return (
        <>
            <section className={cn(styles.ctn)}>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className={cn(styles.innerCtn, 'right-0')}>
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={handleAbolishTask}>
                        과제폐지
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleSeparateTask}>
                        과제분리
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleJoinTask}>
                        과제통합
                    </Button>
                </div>
            </section>
            {isJoinTaskModalOpen && <JoinTaskModal onClose={setIsJoinTaskModalOpen} />}
            {isAbolishTaskModal && <AbolishTaskModal onClose={setIsAbolishTaskModal} />}
        </>
    );
};

export default BottomSection;
