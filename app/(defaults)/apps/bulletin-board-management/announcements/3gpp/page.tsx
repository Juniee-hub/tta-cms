import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 3GPP 공지사항 관리',
};

const ThreeGppPage = () => {
    return (
        <ComponentsList siteCodeId={0} title="3GPP" />
    );
};

export default ThreeGppPage;
