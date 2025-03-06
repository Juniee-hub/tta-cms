// import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/components-data-room-list';
import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/components-data-room-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 자료실 관리',
};


const DataRoomPage = () => {
    return (
        <ComponentsDataRoomList />
    );
};

export default DataRoomPage;
