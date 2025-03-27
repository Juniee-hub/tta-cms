import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ISO/IEC/JTC1 자료실 관리',
};

const IsoIecJct1Page = () => {
    return (
        <ComponentsDataRoomList siteCodeId={10} title="ISO/IEC/JTC1" />
    );
};

export default IsoIecJct1Page;
