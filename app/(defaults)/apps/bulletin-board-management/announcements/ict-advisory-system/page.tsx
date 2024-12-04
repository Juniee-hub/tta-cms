import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const IctAdvisorySystemPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="ICT 자문시스템" titleModal="ICT 자문시스템 수정" />
            </div>
        </div>
    );
};

export default IctAdvisorySystemPage;
