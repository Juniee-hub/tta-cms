import ComponentsDataRoomList from '@/components/bulletin-board-management/components-data-room-list';
import ComponentsFaqList from '@/components/bulletin-board-management/components-faq-list';
import Link from 'next/link';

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
