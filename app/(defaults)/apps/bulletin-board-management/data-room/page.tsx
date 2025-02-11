import ComponentsDataRoomList from '@/components/bulletin-board-management/components-data-room-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 자료실 관리',
};


const DataRoomPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsDataRoomList />
            </div>
        </div>
    );
};

export default DataRoomPage;
