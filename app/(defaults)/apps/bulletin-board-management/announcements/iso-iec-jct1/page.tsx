import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ISO/IEC/JTC1 공지사항 관리',
};

const IsoIecJct1Page = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId={10} title="ISO/IEC/JTC1" />
            </div>
        </div>
    );
};

export default IsoIecJct1Page;
