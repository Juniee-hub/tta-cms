import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsIssueReportList from '@/components/publications-management/components-issue-report-list';
import Link from 'next/link';

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsIssueReportList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
