import ComponentsStandardVideoList from '@/components/publications-management/components-standard-video-list';
import Link from 'next/link';

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsStandardVideoList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
