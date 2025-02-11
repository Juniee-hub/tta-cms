import ComponentsList from '@/components/bulletin-board-management/announcements/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ICT표준화포럼 공지사항 관리',
};

const IctStandardizationForumPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsList siteCodeId={9} title="ICT 표준화 포럼" />
            </div>
        </div>
    );
};

export default IctStandardizationForumPage;
