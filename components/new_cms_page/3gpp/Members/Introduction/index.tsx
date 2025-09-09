'use client';

import { useState } from 'react';
import EditorLayout from '@/components/new_cms/common/editor/EditorLayout';
import { usePathname, useRouter } from 'next/navigation';
import TabSection from './TabSection';
import Title from '@/components/ui/new-cms/Title';
import IndividualMemberSection from './IndividualMemberSection';

export type TapType = '3GPP 멤버 구성 / 3GPP infographic' | 'Individual Members in 3GPP';

const MembersIntroduction = () => {
    const path = usePathname();

    const [currentTab, setCurrentTab] = useState<TapType>('3GPP 멤버 구성 / 3GPP infographic');
    const router = useRouter();

    const onRedirect = () => {
        router.push(path);
    };
    //TODO: 웹 에디터 저장 기능 추가 시 사용
    const onSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            onRedirect();
        }
    };
    return (
        <>
            <Title>3GPP Members</Title>
            <TabSection currentTap={currentTab} onTapChange={setCurrentTab} />
            {currentTab === '3GPP 멤버 구성 / 3GPP infographic' ? <EditorLayout onSave={onSave} /> : <IndividualMemberSection />}
        </>
    );
};

export default MembersIntroduction;
