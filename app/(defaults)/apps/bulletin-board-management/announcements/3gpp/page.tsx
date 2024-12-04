import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const ThreeGppPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="3GPP" titleModal="3GPP 수정" />
            </div>
        </div>
    );
};

export default ThreeGppPage;
