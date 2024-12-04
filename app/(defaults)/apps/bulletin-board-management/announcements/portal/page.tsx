import ComponentsPortalList from '@/components/bulletin-board-management/announcements/components-portial-list';
import ComponentsAnnouncementsList from '@/components/bulletin-board-management/components-announcements-list';
import Link from 'next/link';

const PortalPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsPortalList />
            </div>
        </div>
    );
};

export default PortalPage;
