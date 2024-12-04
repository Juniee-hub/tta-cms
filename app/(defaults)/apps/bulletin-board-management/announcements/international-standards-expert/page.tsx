import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const InternationalStandardsExpertPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="국제표준전문가" titleModal="국제표준전문가 수정" />
            </div>
        </div>
    );
};

export default InternationalStandardsExpertPage;
