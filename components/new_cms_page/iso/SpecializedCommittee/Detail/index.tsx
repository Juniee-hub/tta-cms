'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import BasicInfoFormSection from './BasicInfoFormSection';
import WGSettingSection from './WG/WGSettingSection';
import BottomSection from './BottomSection';
import { usePathname } from 'next/navigation';

export type TapType = 'TS/SC 기본 정보' | 'WG 세팅';

const SpecializedCommitteeDetail = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('TS/SC 기본 정보');
    const pathname = usePathname();
    const pathSegments = pathname?.split('/') || [];
    const lastSegment = pathSegments[pathSegments.length - 1];
    const isCreate = lastSegment === 'create';
    
    // ID 추출 (WG 세팅 탭에서 사용)
    const committeeId = isCreate ? '' : lastSegment;

    return (
        <>
            <Title>전문위원회 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            {currentTap === 'TS/SC 기본 정보' ? (
                <BasicInfoFormSection isCreate={isCreate} committeeId={committeeId}>
                    <BottomSection isCreate={isCreate} />
                </BasicInfoFormSection>
            ) : (
                <WGSettingSection 
                    committeeId={committeeId}
                    isCreate={isCreate}
                />
            )}
        </>
    );
};

export default SpecializedCommitteeDetail;
