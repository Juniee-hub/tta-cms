import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConvergenceStandardList from '@/components/publications-management/components-convergence-standard-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT 융합 표준 프레임워크',
};

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel pt-6">
                <ComponentsChartsList mainSectionId={35} subSectionId={44} siteName={metadata.title?.toString().split(" - ")[1]} />
                <ComponentsConvergenceStandardList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
