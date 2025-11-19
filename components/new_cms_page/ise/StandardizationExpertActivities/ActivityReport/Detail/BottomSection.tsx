import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';

interface Props {
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ onPdf, isPdfLoading = false }: Props) => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_REPORT}>
                목록
            </LinkButton>
            <Button
                width="w-[120px]"
                fontWeight="bold"
                variant="navy"
                onClick={() => {
                    if (isPdfLoading) return;
                    if (onPdf) {
                        onPdf();
                        return;
                    }
                    alert('PDF 출력 대상이 준비되지 않았습니다.');
                }}
                disabled={isPdfLoading}
            >
                {isPdfLoading ? 'PDF 생성 중...' : 'PDF'}
            </Button>
        </section>
    );
};

export default BottomSection;
