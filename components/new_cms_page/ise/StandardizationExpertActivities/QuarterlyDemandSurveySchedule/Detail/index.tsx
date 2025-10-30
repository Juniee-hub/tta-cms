'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import EmailSendingModalContent from '@/components/new_cms/common/modal/EmailSendingModalContent';

const QuarterlyDemandSurveyScheduleDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';
    const [isEmailSendingModalOpen, setIsEmailSendingModalOpen] = useState(false);

    return (
        <section>
            <Title>분기별 수요조사 일정 관리</Title>
            <FormSection />
            <BottomSection state={state} setIsEmailSendingModalOpen={setIsEmailSendingModalOpen} />
            <EmailSendingModalContent isOpen={isEmailSendingModalOpen} onClose={() => setIsEmailSendingModalOpen(false)} />
        </section>
    );
};

export default QuarterlyDemandSurveyScheduleDetail;
