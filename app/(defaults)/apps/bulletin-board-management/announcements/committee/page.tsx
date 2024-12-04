import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const CommitteePage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="표준화위원회" titleModal="표준화위원회 수정" />
            </div>
        </div>
    );
};

export default CommitteePage;
