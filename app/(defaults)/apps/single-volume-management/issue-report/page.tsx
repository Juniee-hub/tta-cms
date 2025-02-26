import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsIssueReportList from '@/components/publications-management/components-issue-report-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 이슈리포트',
};

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList mainSectionId={35} subSectionId={42} />
                <ComponentsIssueReportList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
