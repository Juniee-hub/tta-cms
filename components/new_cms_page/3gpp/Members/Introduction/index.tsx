'use client';

import { useState } from 'react';
import TabSection from './TabSection';
import Title from '@/components/ui/new-cms/Title';
import IndividualMemberSection from './IndividualMemberSection';
import InfographicOf3GPP from '@/components/new_cms_page/3gpp/Members/Introduction/InfographicOf3GPP';

export type TapType = '3GPP 멤버 구성 / 3GPP infographic' | 'Individual Members in 3GPP';

const MembersIntroduction = () => {
    const [currentTab, setCurrentTab] = useState<TapType>('3GPP 멤버 구성 / 3GPP infographic');

    return (
        <>
            <Title>3GPP Members</Title>
            <TabSection currentTap={currentTab} onTapChange={setCurrentTab} />
            {currentTab === '3GPP 멤버 구성 / 3GPP infographic' ? <InfographicOf3GPP /> : <IndividualMemberSection />}
        </>
    );
};

export default MembersIntroduction;
