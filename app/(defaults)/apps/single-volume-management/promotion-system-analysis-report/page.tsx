import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsPromotionSystemAnalysisList from '@/components/publications-management/components-promotion-system-analysis-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT 표준화 추진체계 분석서',
};

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel pt-6">
                <ComponentsChartsList mainSectionId={35} subSectionId={43} siteName={metadata.title?.toString().split(" - ")[1]} />
                <ComponentsPromotionSystemAnalysisList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
