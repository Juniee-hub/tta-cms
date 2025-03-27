import ComponentsFaqList from '@/components/bulletin-board-management/faq/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 사업참가자 자료실 관리',
};

const BusinessParticipantsPage = () => {
    return (
        <ComponentsFaqList siteCodeId={5} title="사업참가자" />
    );
};

export default BusinessParticipantsPage;
