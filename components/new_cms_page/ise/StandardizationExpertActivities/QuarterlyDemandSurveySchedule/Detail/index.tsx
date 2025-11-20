'use client';

import { useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import EmailSendingModalContent from '@/components/new_cms/common/modal/EmailSendingModalContent';
import { useGetDemandSurveyScheduleMngDetail } from '../../hooks/useAdditionalActivitiesQueries';

const QuarterlyDemandSurveyScheduleDetail = () => {
    const FORM_ID = 'quarterly-demand-survey-schedule-form';
    const params = useParams();
    const pathname = usePathname();

    // /create 경로인지 확인
    const isCreatePage = pathname?.includes('/create') || false;
    const dmdReshSsnSeq = params?.id as string;

    const [isEmailSendingModalOpen, setIsEmailSendingModalOpen] = useState(false);

    console.log('🔍 Detail Page - pathname:', pathname, 'isCreatePage:', isCreatePage, 'params:', params, 'dmdReshSsnSeq:', dmdReshSsnSeq);

    // 상세 조회 (생성 페이지가 아닐 때만 enabled)
    const { data: detailData, isLoading, refetch } = useGetDemandSurveyScheduleMngDetail({
        dmdReshSsnSeq: isCreatePage ? '' : dmdReshSsnSeq,
    });

    if (!isCreatePage && isLoading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <p className="text-[#6D7882]">로딩 중...</p>
            </div>
        );
    }

    return (
        <section>
            <Title>분기별 수요조사 일정 관리</Title>
            <FormSection
                detailData={!isCreatePage ? detailData : undefined}
                isCreatePage={isCreatePage}
                dmdReshSsnSeq={!isCreatePage ? dmdReshSsnSeq : undefined}
                formId={FORM_ID}
                onUpdateSuccess={!isCreatePage ? refetch : undefined}
            />
            <BottomSection state={dmdReshSsnSeq || 'create'} setIsEmailSendingModalOpen={setIsEmailSendingModalOpen} formId={FORM_ID} />
            <EmailSendingModalContent isOpen={isEmailSendingModalOpen} onClose={() => setIsEmailSendingModalOpen(false)} />
        </section>
    );
};

export default QuarterlyDemandSurveyScheduleDetail;
