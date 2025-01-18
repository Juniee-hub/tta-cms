import CommonDetailCodeListTable from '@/components/apps/ict-advisory-system/common-detail-code/components-common-detail-code';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Common Detail Code List',
};

const CommonDetailCodeList = () => {
    return <CommonDetailCodeListTable />;
};

export default CommonDetailCodeList;
