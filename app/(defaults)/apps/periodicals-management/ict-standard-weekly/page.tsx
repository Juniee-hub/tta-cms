import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import Link from 'next/link';

const ICTStandardWeeklyPage = async () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        ICT Standard Weekly
                    </Link>
                </li>
            </ul>

            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
            </div>
        </div>
    );
};

export default ICTStandardWeeklyPage;
