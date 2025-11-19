'use client';

import { useMemo, useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import StateModalContent from './StateModalContent';
import { BoardItem } from '../api/board';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    boardList: BoardItem[];
}

// TODO: 추후 관리자명 데이터 불러오는 로직 필요

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, boardList }: Props) => {
    const [isStateModalOpen, setIsStateModalOpen] = useState(false);
    const selectedBoard = useMemo(
        () => (selectedRows.length === 1 ? boardList.find((item) => item.boardId.toString() === selectedRows[0]) : undefined),
        [boardList, selectedRows],
    );
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };
    const actions = {
        onStateChange: () => {
            if (selectedRows.length === 0) {
                alert('답변/상태 변경할 게시글을 선택해주세요.');
                return;
            }

            if (selectedRows.length > 1) {
                alert('답변/상태 변경은 하나의 게시글만 선택할 수 있습니다.');
                return;
            }

            if (!selectedBoard) {
                alert('선택된 게시글 정보를 찾을 수 없습니다.');
                return;
            }

            setIsStateModalOpen(true);
        },
        onSave: () => {
            onConfirm('저장 하시겠습니까?', () => {
                setSelectedRows([]);
                setIsStateModalOpen(false);
            });
        },
    };
    return (
        <section className="mt-[34px] flex justify-between">
            <Button width="w-[140px]" className="border-none" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={actions.onStateChange}>
                답변/상태 변경
            </Button>
            <ModalLayout isOpen={isStateModalOpen} onClose={() => setIsStateModalOpen(false)} title="답변/상태 변경">
                <StateModalContent
                    onClose={() => setIsStateModalOpen(false)}
                    onSave={actions.onSave}
                    selectedRowAdminName="관리자명"
                    boardId={selectedBoard?.boardId}
                    existingAnswer={selectedBoard?.answerInfo?.answer}
                    answerId={selectedBoard?.answerInfo?.answerId}
                />
            </ModalLayout>
        </section>
    );
};

export default BottomSection;
