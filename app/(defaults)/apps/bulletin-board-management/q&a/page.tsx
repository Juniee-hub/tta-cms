import ComponentsQnAList from '@/components/bulletin-board-management/qna/components-qna-list';
import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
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
        title: `포탈 - ${searchParams.siteNameKr ? searchParams.siteNameKr : ''} Q&A 관리`,
    };
}

const QnAPage = ({ searchParams }: Props) => {
    if (!searchParams.siteNameEng || !searchParams.siteNameKr || !searchParams.siteCodeId) {
        return <ComponentsQnAList />;
    }

    return (
        <ComponentsList 
            siteCodeId={parseInt(searchParams.siteCodeId)} 
            title={searchParams.siteNameKr} 
        />
    );
};

export default QnAPage;
