import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화위원회 Q&A 관리',
};

const CommitteePage = () => {
    return (
        <ComponentsList siteCodeId={6} title="표준화위원회" />
    );
};

export default CommitteePage;
