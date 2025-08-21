'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import DomesticConferenceDetailInfo from './Info';
import DomesticConferenceDetailContributionArticle from './ContributionArticle';
import DomesticConferenceDetailAgenda from './Agenda';
import DomesticConferenceDetailOutcome from './Outcome';
import TabSection from './TabSection';

export type TapType = '회의 정보' | '회의 안건' | '기고서' | '회의 결과';

const DomesticConferenceDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';
    const [currentTap, setCurrentTap] = useState<TapType>('회의 정보');

    const renderTabContent = () => {
        switch (currentTap) {
            case '회의 정보':
                return <DomesticConferenceDetailInfo isCreate={isCreate} />;
            case '회의 안건':
                return <DomesticConferenceDetailAgenda />;
            case '기고서':
                return <DomesticConferenceDetailContributionArticle />;
            case '회의 결과':
                return <DomesticConferenceDetailOutcome />;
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

export default DomesticConferenceDetail;
