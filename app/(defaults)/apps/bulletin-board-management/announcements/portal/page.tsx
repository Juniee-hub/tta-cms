import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화포탈 공지사항 관리',
};

const PortalPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId={2} title="표준화포탈" />
            </div>
        </div>
    );
};

export default PortalPage;
