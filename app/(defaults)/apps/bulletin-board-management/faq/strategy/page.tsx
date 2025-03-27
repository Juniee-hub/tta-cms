import ComponentsFaqList from '@/components/bulletin-board-management/faq/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화전략 자료실 관리',
};

const StrategyPage = () => {
    return (
        <ComponentsFaqList siteCodeId={3} title="표준화전략" />
    );
};

export default StrategyPage;

