import ComponentsAnnouncementsList from '@/components/bulletin-board-management/announcements/components-announcements-list';
import ComponentsList from '@/components/bulletin-board-management/announcements/site/components-site-list';
import { Metadata } from 'next';

interface Props {
    searchParams: {
        siteNameEng: string;
        siteNameKr: string;
        siteCodeId: string;
    }
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    return {
        title: `포탈 - ${searchParams.siteNameKr ? searchParams.siteNameKr : ''} 공지사항 관리`,
    };
}

const AnnouncementsPage = ({ searchParams }: Props) => {
    if (!searchParams.siteNameEng || !searchParams.siteNameKr || !searchParams.siteCodeId) {
        return <ComponentsAnnouncementsList />;
    }

    return (
        <ComponentsList 
            siteCodeId={parseInt(searchParams.siteCodeId)} 
            title={searchParams.siteNameKr} 
        />
    );
};

export default AnnouncementsPage;
