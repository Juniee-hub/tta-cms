import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT표준기술자문시스템 공지사항 관리',
};

const IctAdvisorySystemPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId={4} title="ICT 자문시스템" />
            </div>
        </div>
    );
};

export default IctAdvisorySystemPage;
