import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화포탈 Q&A 관리',
};

const PortalPage = () => {
    return (
        <ComponentsList siteCodeId={2} title="표준화포탈" />
    );
};

export default PortalPage;
