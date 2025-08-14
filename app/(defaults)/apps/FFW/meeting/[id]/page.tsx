import MeetingDetail from '@/components/new_cms_page/ffw/Meeting/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 회의일정',
};

const Page = () => {
    return <MeetingDetail />;
};

export default Page;
