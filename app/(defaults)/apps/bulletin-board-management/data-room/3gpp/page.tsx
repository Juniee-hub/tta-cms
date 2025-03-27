import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 3GPP 자료실 관리',
};

const ThreeGppPage = () => {
    return (
        <ComponentsDataRoomList siteCodeId={0} title="3GPP" />
    );
};

export default ThreeGppPage;
