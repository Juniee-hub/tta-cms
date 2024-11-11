import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsConsultingCasesList from '@/components/publications-management/components-consulting-cases-list';
import Link from 'next/link';

const AdvisoryCasebookPage = async () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        표준해설서/자문사례집
                    </Link>
                </li>
            </ul>

            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsConsultingCasesList />
            </div>
        </div>
    );
};

export default AdvisoryCasebookPage;
