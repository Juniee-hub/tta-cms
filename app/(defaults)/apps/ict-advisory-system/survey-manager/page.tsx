import ServeyManagerListTable from '@/components/apps/ict-advisory-system/survey-manager/components-survey-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 설문관리',
};

const SurveyManagementList = () => {
    return <ServeyManagerListTable />;
};

export default SurveyManagementList;
