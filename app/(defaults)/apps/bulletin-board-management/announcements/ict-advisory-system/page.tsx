import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT표준기술자문시스템 공지사항 관리',
};

const IctAdvisorySystemPage = () => {
    return (
        <ComponentsList siteCodeId={4} title="ICT 자문시스템" />
    );
};

export default IctAdvisorySystemPage;
