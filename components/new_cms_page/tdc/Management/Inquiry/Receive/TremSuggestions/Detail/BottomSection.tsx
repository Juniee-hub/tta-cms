'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { TDC } from '@/constants/routes';
import EmailSendingModalContent from '../../EmailSendingModalContent';

const BottomSection = () => {
    const [isEmailSendingModalOpen, setIsEmailSendingModalOpen] = useState(false);
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.MANAGEMENT.INQUIRY.RECEIVE.TERM_SUGGESTIONS}>
                    목록
                </LinkButton>
            </div>
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={() => setIsEmailSendingModalOpen(true)}>
                    메일발송
                </Button>
            </>
            <EmailSendingModalContent isOpen={isEmailSendingModalOpen} onClose={() => setIsEmailSendingModalOpen(false)} />
        </section>
    );
};

export default BottomSection;
