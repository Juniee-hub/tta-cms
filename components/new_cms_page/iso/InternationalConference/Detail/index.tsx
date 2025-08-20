'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import InternationalConferenceDetailInfo from './Info';
import InternationalConferenceDetailAgenda from './Agenda';
import InternationalConferenceDetailContributionArticle from './ContributionArticle';
import InternationalConferenceDetailOutcome from './Outcome';

export type TapType = '회의 정보' | '회의 안건' | '기고서' | '회의 결과';

const InternationalConferenceDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';
    const [currentTap, setCurrentTap] = useState<TapType>('회의 정보');

    const renderTabContent = () => {
        switch (currentTap) {
            case '회의 정보':
                return <InternationalConferenceDetailInfo isCreate={isCreate} />;
            case '회의 안건':
                return <InternationalConferenceDetailAgenda />;
            case '기고서':
                return <InternationalConferenceDetailContributionArticle />;
            case '회의 결과':
                return <InternationalConferenceDetailOutcome />;
        }
    };

    return (
        <>
            <Title>전체 국내회의</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            {renderTabContent()}
        </>
    );
};

export default InternationalConferenceDetail;
