import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConvergenceStandardList from '@/components/publications-management/components-convergence-standard-list';
import Link from 'next/link';

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsConvergenceStandardList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
