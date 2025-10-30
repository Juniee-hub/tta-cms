import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { useMeetingResultList } from '../../hooks/useDomesticConference';
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    no?: string;
}

const DomesticConferenceDetailOutcome = ({ no }: Props) => {
    const { data: resultData, isLoading } = useMeetingResultList(no);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <SubTableSection type="outcome" title="회의 결과 첨부파일" data={resultData} />
            <BottomSection />
        </>
    );
};

export default DomesticConferenceDetailOutcome;
