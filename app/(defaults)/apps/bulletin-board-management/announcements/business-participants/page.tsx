import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const BusinessParticipantsPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId="5" title="사업참가자" />
            </div>
        </div>
    );
};

export default BusinessParticipantsPage;
