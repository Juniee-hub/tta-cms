'use client';

import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import EmailSendingModalContent from '@/components/new_cms/common/modal/EmailSendingModalContent';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const [isEmailSendingModalOpen, setIsEmailSendingModalOpen] = useState(false);
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={() => setIsEmailSendingModalOpen(true)}>
                    메일 발송
                </Button>
            </div>
            <EmailSendingModalContent isOpen={isEmailSendingModalOpen} onClose={() => setIsEmailSendingModalOpen(false)} />
        </section>
    );
};

export default BottomSection;
