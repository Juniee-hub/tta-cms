import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 국제표준전문가 공지사항 관리',
};

const InternationalStandardsExpertPage = () => {
    return (
        <ComponentsList siteCodeId={8} title="국제표준전문가" />
    );
};

export default InternationalStandardsExpertPage;
