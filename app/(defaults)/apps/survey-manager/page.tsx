import SurveyManager from '@/components/apps/survey-manager/components-apps-survey-manager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Survey Manager List',
};

const SurveyManagerList = () => {
    return <SurveyManager />;
};

export default SurveyManagerList;
