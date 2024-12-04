import ComponentsAnnouncementsList from '@/components/bulletin-board-management/components-announcements-list';
import Link from 'next/link';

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
