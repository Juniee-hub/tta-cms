import ServeyManagerListTable from '@/components/apps/ict-advisory-system/survey-manager/components-survey-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Survey Manager List',
};

const SurveyManagementList = () => {
    return <ServeyManagerListTable />;
};

export default SurveyManagementList;
