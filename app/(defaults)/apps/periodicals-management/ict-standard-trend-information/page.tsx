import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsPublicationList from '@/components/publications-management/components-publication-list';
import Link from 'next/link';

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
