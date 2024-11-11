import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsIssueReportList from '@/components/publications-management/components-issue-report-list';
import Link from 'next/link';

const PromotionSystemAnalysisReportPage = async () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        ICT 표준화 추진체계 분석서
                    </Link>
                </li>
            </ul>

            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsIssueReportList />
            </div>
        </div>
    );
};

export default PromotionSystemAnalysisReportPage;
