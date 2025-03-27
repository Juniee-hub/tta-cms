import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화전략 Q&A 관리',
};

const StrategyPage = () => {
    return (
        <ComponentsList siteCodeId={3} title="표준화전략" />
    );
};

export default StrategyPage;

