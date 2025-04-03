import ComponentsFaqList from '@/components/bulletin-board-management/faq/components-faq-list';
import ComponentsList from '@/components/bulletin-board-management/faq/site/components-site-list';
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
        title: `포탈 - ${searchParams.siteNameKr ? searchParams.siteNameKr : ''} FAQ 관리`,
    };
}

const FaqPage = ({ searchParams }: Props) => {
    if (!searchParams.siteNameEng || !searchParams.siteNameKr || !searchParams.siteCodeId) {
        return <ComponentsFaqList />;
    }

    return (
        <ComponentsList 
            siteCodeId={parseInt(searchParams.siteCodeId)} 
            title={searchParams.siteNameKr} 
        />
    );
};

export default FaqPage;
