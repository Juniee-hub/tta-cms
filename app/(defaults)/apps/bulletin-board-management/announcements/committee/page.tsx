import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const CommitteePage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId="6" title="표준화위원회" />
            </div>
        </div>
    );
};

export default CommitteePage;
