import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 용어사전 자료실 관리',
};

const GlossaryPage = () => {
    return (
        <ComponentsDataRoomList siteCodeId={7} title="용어사전" />
    );
};

export default GlossaryPage;
