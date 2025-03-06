import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ISO/IEC/JTC1 공지사항 관리',
};

const IsoIecJct1Page = () => {
    return (
        <ComponentsList siteCodeId={10} title="ISO/IEC/JTC1" />
    );
};

export default IsoIecJct1Page;
