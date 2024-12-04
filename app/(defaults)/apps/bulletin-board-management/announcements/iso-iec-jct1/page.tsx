import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const IsoIecJct1Page = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="ISO/IEC/JTC1" titleModal="ISO/IEC/JTC1 수정" />
            </div>
        </div>
    );
};

export default IsoIecJct1Page;
