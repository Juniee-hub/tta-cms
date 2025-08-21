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
    const isCreate = pathname?.split('/').pop() === 'create';

    return (
        <>
            <Title>전문위원회 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            {currentTap === 'TS/SC 기본 정보' ? (
                <BasicInfoFormSection isCreate={isCreate}>
                    <BottomSection isCreate={isCreate} />
                </BasicInfoFormSection>
            ) : (
                <WGSettingSection totalCount={10} />
            )}
        </>
    );
};

export default SpecializedCommitteeDetail;
