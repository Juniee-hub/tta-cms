import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT표준기술자문시스템 자료실 관리',
};

const IctAdvisorySystemPage = () => {
    return (
        <ComponentsDataRoomList siteCodeId={4} title="ICT 자문시스템" />
    );
};

export default IctAdvisorySystemPage;
