import PersonalInformationInquiryHistory from '@/components/new_cms_page/bpt/PersonalInformationInquiryHistory';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 개인정보조회이력 관리',
};

const Page = () => {
    return <PersonalInformationInquiryHistory />;
};

export default Page;
