import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 표준화전략 공지사항 관리',
};

const StrategyPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId={3} title="표준화전략" />
            </div>
        </div>
    );
};

export default StrategyPage;

