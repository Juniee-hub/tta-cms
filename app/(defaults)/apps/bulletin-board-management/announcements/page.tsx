import ComponentsAnnouncementsList from '@/components/bulletin-board-management/components-announcements-list';
import Link from 'next/link';

const AnnouncementsPage = () => {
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
                <ComponentsAnnouncementsList />
            </div>
        </div>
    );
};

export default AnnouncementsPage;
