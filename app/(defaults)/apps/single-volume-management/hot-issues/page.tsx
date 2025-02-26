import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsHotIssuesList from '@/components/publications-management/components-hot-issues-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT 우수표준/핫이슈',
};

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList mainSectionId={35} subSectionId={45} />
                <ComponentsHotIssuesList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
