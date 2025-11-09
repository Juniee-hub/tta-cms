import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

interface Props {
    state: string;
    setIsEmailSendingModalOpen: (isOpen: boolean) => void;
    formId: string;
}

const BottomSection = ({ state, setIsEmailSendingModalOpen, formId }: Props) => {
    const isCreate = state === 'create';
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE);
    };

    const actions = {
        onDelete: () => {
            const confirmed = window.confirm('삭제 하시겠습니까?');
            if (confirmed) {
                onRedirect();
            }
        },
    };

    const randerComponents = () => {
        if (isCreate) {
            return (
                <Button width="w-[120px]" fontWeight="bold" type="submit" form={formId} variant="navy">
                    등록
                </Button>
            );
        }

        return (
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" type="submit" form={formId} variant="blue">
                    수정
                </Button>
                <Button width="w-[140px]" fontWeight="bold" type="submit" variant="navy" onClick={() => setIsEmailSendingModalOpen(true)}>
                    수요조사 메일발송
                </Button>
            </div>
        );
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE}>
                    목록
                </LinkButton>
            </div>
            {randerComponents()}
        </section>
    );
};

export default BottomSection;
