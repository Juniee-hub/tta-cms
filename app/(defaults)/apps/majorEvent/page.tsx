import ComponentsAnnouncementsList from '@/components/apps/majorEvent/components-apps-majorEvent-list';
import ComponentsList from '@/components/apps/majorEvent/site/components-apps-majorEvent-site-list';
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
        title: `포탈 - ${searchParams.siteNameKr ? searchParams.siteNameKr : ''} 주요 행사 관리`,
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
