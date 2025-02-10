import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConsultingCasesList from '@/components/publications-management/components-consulting-cases-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준해설서/자문사례집',
};

const AdvisoryCasebookPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsConsultingCasesList />
            </div>
        </div>
    );
};

export default AdvisoryCasebookPage;
