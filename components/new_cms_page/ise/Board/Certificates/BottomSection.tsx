'use client';

import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import StateModalContent from './StateModalContent';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
}

// TODO: 추후 관리자명 데이터 불러오는 로직 필요

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows }: Props) => {
    const [isStateModalOpen, setIsStateModalOpen] = useState(false);
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };
    const actions = {
        onStateChange: () => {
            if (selectedRows.length === 1) {
                setIsStateModalOpen(true);
            }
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
                <StateModalContent onClose={() => setIsStateModalOpen(false)} onSave={actions.onSave} selectedRowAdminName="관리자명" />
            </ModalLayout>
        </section>
    );
};

export default BottomSection;
