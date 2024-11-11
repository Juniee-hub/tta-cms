import ComponentsPortalList from '@/components/bulletin-board-management/announcements/components-portial-list';
import ComponentsAnnouncementsList from '@/components/bulletin-board-management/components-announcements-list';
import Link from 'next/link';

const PortalPage = () => {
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
                <ComponentsPortalList />
            </div>
        </div>
    );
};

export default PortalPage;
