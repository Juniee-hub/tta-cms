import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - TTA 저널',
};

const TTAJournalPage = () => {
    return (
        <div>
            <div className="panel pt-6">
                {/* <ComponentsChartsList mainSectionId={0} subSectionId={0} /> */}
            </div>
        </div>
    );
};

export default TTAJournalPage;
