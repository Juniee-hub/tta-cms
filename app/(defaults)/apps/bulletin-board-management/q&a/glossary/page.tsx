import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 용어사전 Q&A 관리',
};

const GlossaryPage = () => {
    return (
        <ComponentsList siteCodeId={7} title="용어사전" />
    );
};

export default GlossaryPage;
