import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';

const BottomSection = () => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}>
                목록
            </LinkButton>
            <Button width="w-[120px]" fontWeight="bold" variant="navy">
                PDF
            </Button>
        </section>
    );
};

export default BottomSection;
