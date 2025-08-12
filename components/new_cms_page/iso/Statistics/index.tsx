'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import ContentSection from './ContentSection';
import BottomSection from './BottomSection';

export type TapType = '통계관리 01' | '통계관리 02' | '통계관리 03' | '통계관리 04' | '통계관리 05' | '통계관리 06' | '통계관리 07';

const Statistics = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('통계관리 01');

    return (
        <>
            <Title>통계관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <ContentSection />
            <BottomSection />
        </>
    );
};

export default Statistics;
