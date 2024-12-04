import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const GlossaryPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="용어사전" titleModal="용어사전 수정" />
            </div>
        </div>
    );
};

export default GlossaryPage;
