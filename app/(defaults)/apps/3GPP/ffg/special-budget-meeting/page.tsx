import SpecialBudgetMeeting from '@/components/new_cms_page/3gpp/FFG/SpecialBudgetMeeting';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 재정분담 특별회의',
};

const Page = () => {
    return <SpecialBudgetMeeting />;
};

export default Page;
