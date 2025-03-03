import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT Standard Weekly',
};

const ICTStandardWeeklyPage = async () => {
    return (
        <div>
            <div className="panel pt-6">
                {/* <ComponentsChartsList mainSectionId={0} subSectionId={0} /> */}
            </div>
        </div>
    );
};

export default ICTStandardWeeklyPage;
