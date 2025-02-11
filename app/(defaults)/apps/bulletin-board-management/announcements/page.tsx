import ComponentsAnnouncementsList from '@/components/bulletin-board-management/components-announcements-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 공지사항 관리',
};

const AnnouncementsPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsAnnouncementsList />
            </div>
        </div>
    );
};

export default AnnouncementsPage;
