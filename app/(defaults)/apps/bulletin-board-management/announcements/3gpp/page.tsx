import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 3GPP 공지사항 관리',
};

const ThreeGppPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId={0} title="3GPP" />
            </div>
        </div>
    );
};

export default ThreeGppPage;
