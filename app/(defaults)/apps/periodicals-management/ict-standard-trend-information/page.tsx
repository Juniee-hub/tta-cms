import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsPublicationList from '@/components/publications-management/components-publication-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 해외 ICT 표준화 동향 정보',
};

const ICTStandardTrendInformationPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsPublicationList />
            </div>
        </div>
    );
};

export default ICTStandardTrendInformationPage;
