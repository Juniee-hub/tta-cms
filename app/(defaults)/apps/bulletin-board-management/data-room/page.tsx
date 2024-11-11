import ComponentsDataRoomList from '@/components/bulletin-board-management/components-data-room-list';
import ComponentsFaqList from '@/components/bulletin-board-management/components-faq-list';
import Link from 'next/link';

const DataRoomPage = () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        공지사항 관리
                    </Link>
                </li>
            </ul>

            <div className="panel overflow-x-hidden pt-5">
                <ComponentsDataRoomList />
            </div>
        </div>
    );
};

export default DataRoomPage;
