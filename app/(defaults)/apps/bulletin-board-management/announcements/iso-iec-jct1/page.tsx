import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const IsoIecJct1Page = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId="10" title="ISO/IEC/JTC1" />
            </div>
        </div>
    );
};

export default IsoIecJct1Page;
