import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsPromotionSystemAnalysisList from '@/components/publications-management/components-promotion-system-analysis-list';
import Link from 'next/link';

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsPromotionSystemAnalysisList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
