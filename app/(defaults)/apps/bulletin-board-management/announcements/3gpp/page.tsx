import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';

const ThreeGppPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId="0" title="3GPP" />
            </div>
        </div>
    );
};

export default ThreeGppPage;
