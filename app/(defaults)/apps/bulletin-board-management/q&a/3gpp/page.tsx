import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 3GPP Q&A 관리',
};

const ThreeGppPage = () => {
    return (
        <ComponentsList siteCodeId={0} title="3GPP" />
    );
};

export default ThreeGppPage;
