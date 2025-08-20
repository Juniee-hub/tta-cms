import { Metadata } from 'next';
import MeetingDetail from '@/components/new_cms_page/3gpp/NewsNotice/Meetings/Detail';

export const metadata: Metadata = {
    title: '3GPP Meetings',
};

const Page = () => {
    return <MeetingDetail />;
};

export default Page;
