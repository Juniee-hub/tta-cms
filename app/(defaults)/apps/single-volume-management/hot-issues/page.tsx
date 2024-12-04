import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsHotIssuesList from '@/components/publications-management/components-hot-issues-list';
import Link from 'next/link';

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsHotIssuesList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
