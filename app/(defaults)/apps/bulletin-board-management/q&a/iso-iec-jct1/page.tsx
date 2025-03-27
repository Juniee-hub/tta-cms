import ComponentsList from '@/components/bulletin-board-management/qna/site/components-site-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - ISO/IEC/JTC1 Q&A 관리',
};

const IsoIecJct1Page = () => {
    return (
        <ComponentsList siteCodeId={10} title="ISO/IEC/JTC1" />
    );
};

export default IsoIecJct1Page;
