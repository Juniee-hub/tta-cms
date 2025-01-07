import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const IctStandardizationForumPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId="9" title="ICT 표준화 포럼" />
            </div>
        </div>
    );
};

export default IctStandardizationForumPage;
