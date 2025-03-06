import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 사업참가자 공지사항 관리',
};

const BusinessParticipantsPage = () => {
    return (
        <ComponentsList siteCodeId={5} title="사업참가자" />
    );
};

export default BusinessParticipantsPage;
