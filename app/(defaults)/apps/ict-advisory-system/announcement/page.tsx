import AnnouncementListTable from '@/components/apps/ict-advisory-system/announcement/components-announcement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 공지사항',
};

const AnnouncementList = () => {
    return <AnnouncementListTable />;
};

export default AnnouncementList;
