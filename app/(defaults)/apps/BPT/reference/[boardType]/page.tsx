import Reference from '@/components/new_cms_page/bpt/Reference';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 고객센터',
};
type Params = {
    params: { boardType: string };
};
const Page = ({ params }: Params) => {
    const { boardType } = params;

    return <Reference boardType={boardType} />;
};

export default Page;
