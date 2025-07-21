'use client';

import { useState } from 'react';
import EditorLayout from '@/components/new_cms/common/editor/EditorLayout';
import { useRouter } from 'next/navigation';
import { THREE_GPP } from '@/constants/routes';
import TabSection from './TabSection';
import Title from '@/components/ui/new-cms/Title';
import IndividualMemberSection from './IndividualMemberSection';

export type TapType = '3GPP 멤버 구성 / 3GPP infographic' | 'Individual Members in 3GPP';

const MembersIntroduction = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('3GPP 멤버 구성 / 3GPP infographic');
    const router = useRouter();

    const onRedirect = () => {
        router.push(THREE_GPP.MEMBERS.INTRODUCTION);
    };
    //TODO: 저장 기능 추가 시 사용
    const onSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            onRedirect();
        }
    };
    return (
        <>
            <Title>3GPP Members</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            {currentTap === '3GPP 멤버 구성 / 3GPP infographic' ? <EditorLayout onSave={onSave} /> : <IndividualMemberSection />}
        </>
    );
};

export default MembersIntroduction;
