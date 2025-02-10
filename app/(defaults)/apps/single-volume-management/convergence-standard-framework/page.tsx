import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConvergenceStandardList from '@/components/publications-management/components-convergence-standard-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT 융합 표준 프레임워크',
};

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
