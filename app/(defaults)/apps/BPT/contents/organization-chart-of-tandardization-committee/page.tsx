import ContentsOrganizationChartOfTandardizationCommittee from '@/components/new_cms_page/bpt/ContentsOrganizationChartOfTandardizationCommittee';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 컨텐츠 관리',
};

const Page = () => {
    return <ContentsOrganizationChartOfTandardizationCommittee />;
};

export default Page;
