import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 국제표준전문가 자료실 관리',
};

const InternationalStandardsExpertPage = () => {
    return (
        <ComponentsDataRoomList siteCodeId={8} title="국제표준전문가" />
    );
};

export default InternationalStandardsExpertPage;
