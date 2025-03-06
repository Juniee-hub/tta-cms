import ComponentsAnnouncementsList from '@/components/bulletin-board-management/announcements/components-announcements-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 공지사항 관리',
};

const AnnouncementsPage = () => {
    return (
        <ComponentsAnnouncementsList />
    );
};

export default AnnouncementsPage;
