import ReferencePostRegister from '@/components/new_cms_page/bpt/ReferencePostRegister';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 고객센터',
};

type Params = {
    params: { boardType: string; id: string };
};

const Page = ({ params }: Params) => {
    const { boardType, id } = params;
    return <ReferencePostRegister boardType={boardType} id={id} />;
};

export default Page;
