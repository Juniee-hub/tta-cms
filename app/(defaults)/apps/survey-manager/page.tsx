import SurveyManager from '@/components/apps/survey-manager/components-apps-survey-manager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 설문 조사 관리',
};

const SurveyManagerList = () => {
    return <SurveyManager />;
};

export default SurveyManagerList;
