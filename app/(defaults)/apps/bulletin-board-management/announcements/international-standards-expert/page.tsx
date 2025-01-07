import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const InternationalStandardsExpertPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList title="국제표준전문가" siteCodeId="8" />
            </div>
        </div>
    );
};

export default InternationalStandardsExpertPage;
