import AnnouncementListTable from '@/components/apps/ict-advisory-system/announcement/components-announcement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Announcement List',
};

const AnnouncementList = () => {
    return <AnnouncementListTable />;
};

export default AnnouncementList;
