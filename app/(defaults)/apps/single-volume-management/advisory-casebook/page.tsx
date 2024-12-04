import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConsultingCasesList from '@/components/publications-management/components-consulting-cases-list';
import Link from 'next/link';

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
