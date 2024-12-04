import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const BusinessParticipantsPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="사업참가자" titleModal="사업참가자 수정" />
            </div>
        </div>
    );
};

export default BusinessParticipantsPage;
