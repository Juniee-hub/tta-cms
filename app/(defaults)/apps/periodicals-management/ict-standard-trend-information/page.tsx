import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsPublicationList from '@/components/publications-management/components-publication-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 해외 ICT 표준화 동향 정보',
};

const ICTStandardTrendInformationPage = async () => {
    return (
        <div>
            <div className="panel pt-6">
                <ComponentsChartsList mainSectionId={34} subSectionId={39} siteName={metadata.title?.toString().split(" - ")[1]} />
                <ComponentsPublicationList />
            </div>
        </div>
    );
};

export default ICTStandardTrendInformationPage;
