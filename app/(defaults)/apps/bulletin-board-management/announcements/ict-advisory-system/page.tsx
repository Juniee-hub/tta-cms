import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const IctAdvisorySystemPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId="4" title="ICT 자문시스템" />
            </div>
        </div>
    );
};

export default IctAdvisorySystemPage;
