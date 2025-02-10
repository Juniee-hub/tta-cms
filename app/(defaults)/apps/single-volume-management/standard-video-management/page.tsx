import ComponentsStandardVideoList from '@/components/publications-management/components-standard-video-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준 동영상 관리',
};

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
