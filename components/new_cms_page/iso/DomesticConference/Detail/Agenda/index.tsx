import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { useMeetingAgenda } from '../../hooks/useDomesticConference';
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    no?: string;
}

const DomesticConferenceDetailAgenda = ({ no }: Props) => {
    const { data: agendaData, isLoading } = useMeetingAgenda(no);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <SubTableSection type="agenda" title="회의 안건 첨부파일" data={agendaData} />
            <BottomSection />
        </>
    );
};

export default DomesticConferenceDetailAgenda;
