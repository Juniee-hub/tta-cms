import ComponentsDataRoomList from '@/components/bulletin-board-management/data-room/components-dataroom-list';
import ComponentsList from '@/components/bulletin-board-management/data-room/site/components-site-list';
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
        title: `포탈 - ${searchParams.siteNameKr ? searchParams.siteNameKr : ''} 자료실 관리`,
    };
}

const DataRoomPage = ({ searchParams }: Props) => {
    if (!searchParams.siteNameEng || !searchParams.siteNameKr || !searchParams.siteCodeId) {
        return <ComponentsDataRoomList />;
    }

    return (
        <ComponentsList 
            siteCodeId={parseInt(searchParams.siteCodeId)} 
            title={searchParams.siteNameKr} 
        />
    );
};

export default DataRoomPage;
