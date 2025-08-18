import Meeting from '@/components/new_cms_page/ffw/Meeting';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 회의일정',
};

const Page = () => {
    return <Meeting />;
};

export default Page;
