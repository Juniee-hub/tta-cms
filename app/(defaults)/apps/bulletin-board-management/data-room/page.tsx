import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/components-dataroom-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 공지사항 관리',
};

const DataRoomPage = () => {
    return (
        <ComponentsDataRoomList />
    );
};

export default DataRoomPage;
