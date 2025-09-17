import CommitteeMeetingDetail from '@/components/new_cms_page/3gpp/FFG/CommitteeMeeting/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP TTA FFG 회의일정',
};
const Page = () => {
    return <CommitteeMeetingDetail />;
};

export default Page;
