import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConsultingCasesList from '@/components/publications-management/components-consulting-cases-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준해설서/자문사례집',
};

const AdvisoryCasebookPage = async () => {
    return (
        <div>
            <div className="panel pt-6">
                <ComponentsChartsList mainSectionId={35} subSectionId={41} siteName={metadata.title?.toString().split(" - ")[1]} />
                <ComponentsConsultingCasesList />
            </div>
        </div>
    );
};

export default AdvisoryCasebookPage;
