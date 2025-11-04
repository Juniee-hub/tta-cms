import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';
import type { ExpertsOrganMngDetail } from '../../api/expertActivities';

interface Props {
    detailData: ExpertsOrganMngDetail;
}

const BottomSection = ({ detailData }: Props) => {
    const handlePDF = () => {
        // TODO: PDF 다운로드 기능 구현
        console.log('PDF 다운로드');
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG}>
                목록
            </LinkButton>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handlePDF}>
                PDF
            </Button>
        </section>
    );
};

export default BottomSection;
