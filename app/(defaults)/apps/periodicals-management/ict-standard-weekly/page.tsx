import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import Link from 'next/link';

const ICTStandardWeeklyPage = async () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
            </div>
        </div>
    );
};

export default ICTStandardWeeklyPage;
