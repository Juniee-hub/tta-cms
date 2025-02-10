import TabsStandard from '@/components/apps/ict-strategy/standard-structure/tabs-standard';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 표준구조모델',
};

const ICTStandardStructure = () => {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <TabsStandard />
        </div>
    );
};

export default ICTStandardStructure;
