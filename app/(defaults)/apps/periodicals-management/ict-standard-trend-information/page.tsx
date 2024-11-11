import ComponentsChartsList from '@/components/publications-management/components-charts-list';
import ComponentsPublicationList from '@/components/publications-management/components-publication-list';
import Link from 'next/link';

const ICTStandardTrendInformationPage = async () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        해외 ICT표준화 동향정보
                    </Link>
                </li>
            </ul>

            <div className="panel overflow-x-hidden pt-5">
                <ComponentsChartsList />
                <ComponentsPublicationList />
            </div>
        </div>
    );
};

export default ICTStandardTrendInformationPage;
