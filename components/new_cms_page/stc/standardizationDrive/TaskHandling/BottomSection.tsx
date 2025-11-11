'use client';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { JoinTaskModal, AbolishTaskModal } from '@/components/new_cms/stc/modal';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, renderCount }: Props) => {
    const [isJoinTaskModalOpen, setIsJoinTaskModalOpen] = useState(false);
    const [isAbolishTaskModal, setIsAbolishTaskModal] = useState(false);

    function handleAbolishTask() {
        if (selectedRows.length > 0) {
            setIsAbolishTaskModal(true);
            //TODO: - 선택된 표준 과제 데이터 과제 폐지 기능
            //- 상태값이 표준안심의 단계 일 때 가능
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }
    function handleSeparateTask() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 표준 과제 데이터 과제 분리 기능
            //- 상태값이 표준안심의 단계 일 떄 가능
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }
    function handleJoinTask() {
        if (selectedRows.length > 0) {
            setIsJoinTaskModalOpen(true);
            //TODO: - 선택된 데이터 과제 통합을 위한 팝업 생성 기능
            //- 상태값이 표준안심의 단계 일 때 가능
            //- 같은 과제 번호가 아닐 때는 오류 팝업 생성
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }

    return (
        <>
            {' '}
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,

                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={handleAbolishTask}>
                                과제폐지
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleSeparateTask}>
                                과제분리
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleJoinTask}>
                                과제통합
                            </Button>
                        </>
                    ),
                }}
            />
            {/* 과제통합 */}
            {isJoinTaskModalOpen && <JoinTaskModal onClose={setIsJoinTaskModalOpen} />}
            {/* 과제폐지 */}
            {isAbolishTaskModal && <AbolishTaskModal onClose={setIsAbolishTaskModal} />}
        </>
    );
};

export default BottomSection;
