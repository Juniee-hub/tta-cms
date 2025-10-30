import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

interface Props {
    state: string;
    setIsEmailSendingModalOpen: (isOpen: boolean) => void;
}

const BottomSection = ({ state, setIsEmailSendingModalOpen }: Props) => {
    const isCreate = state === 'create';
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE);
    };

    const onConfirm = (message: string, callback: () => void, e?: React.MouseEvent) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            return callback();
        }

        e?.preventDefault();
        return;
    };

    const actions = {
        onCreate: (e: React.MouseEvent) => {
            onConfirm('등록 하시겠습니까?', onRedirect, e);
        },
        onUpdate: (e: React.MouseEvent) => {
            onConfirm('수정 하시겠습니까?', onRedirect, e);
        },
        onDelete: () => {
            onConfirm('삭제 하시겠습니까?', onRedirect);
        },
    };

    const randerComponents = () => {
        if (isCreate) {
            return (
                <Button width="w-[120px]" fontWeight="bold" type="submit" variant="navy" onClick={(e: React.MouseEvent) => actions.onCreate(e)}>
                    등록
                </Button>
            );
        }

        return (
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" type="submit" variant="blue" onClick={(e: React.MouseEvent) => actions.onUpdate(e)}>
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
