import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화위원회 자료실 관리',
};

const CommitteePage = () => {
    return (
        <ComponentsDataRoomList siteCodeId={6} title="표준화위원회" />
    );
};

export default CommitteePage;
