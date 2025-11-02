'use client';

import { useState } from 'react';
import { usePathname, useParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import DomesticConferenceDetailInfo from './Info';
import DomesticConferenceDetailContributionArticle from './ContributionArticle';
import DomesticConferenceDetailAgenda from './Agenda';
import DomesticConferenceDetailOutcome from './Outcome';
import TabSection from './TabSection';

export type TapType = '회의 정보' | '회의 안건' | '기고서' | '회의 결과';

const DomesticConferenceDetail = () => {
    const pathname = usePathname();
    const params = useParams();
    const no = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';
    const [currentTap, setCurrentTap] = useState<TapType>('회의 정보');
    
    console.log('🔍 [Detail] pathname:', pathname);
    console.log('🔍 [Detail] params:', params);
    console.log('🔍 [Detail] no:', no, typeof no);
    console.log('🔍 [Detail] isCreate:', isCreate);

    const renderTabContent = () => {
        switch (currentTap) {
            case '회의 정보':
                return <DomesticConferenceDetailInfo isCreate={isCreate} no={no} />;
            case '회의 안건':
                return <DomesticConferenceDetailAgenda no={no} />;
            case '기고서':
                return <DomesticConferenceDetailContributionArticle no={no} />;
            case '회의 결과':
                return <DomesticConferenceDetailOutcome no={no} />;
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
