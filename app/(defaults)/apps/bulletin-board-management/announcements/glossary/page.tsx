import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 용어사전 공지사항 관리',
};

const GlossaryPage = () => {
    return (
        <ComponentsList siteCodeId={7} title="용어사전" />
    );
};

export default GlossaryPage;
