import ComponentsFaqList from '@/components/bulletin-board-management/faq/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화포탈 자료실 관리',
};

const PortalPage = () => {
    return (
        <ComponentsFaqList siteCodeId={2} title="표준화포탈" />
    );
};

export default PortalPage;
