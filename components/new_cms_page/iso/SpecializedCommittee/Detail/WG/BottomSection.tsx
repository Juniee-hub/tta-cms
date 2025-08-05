import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import LinkButton from '@/components/ui/new-cms/LinkButton';

interface Props {
    isCreate: boolean;
}

const BottomSection = ({ isCreate }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.SPECIALIZED_COMMITTEE);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onCreate: () => {
            onConfirm('등록 하시겠습니까?', onRedirect);
        },
        onUpdate: () => {
            onConfirm('수정 하시겠습니까?', onRedirect);
        },
        onDelete: () => {
            onConfirm('삭제 하시겠습니까?', onRedirect);
        },
    };

    const randerComponents = () => {
        if (isCreate) {
            return (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={() => router.push(ISO.SPECIALIZED_COMMITTEE)}>
                        취소
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onCreate}>
                        등록
                    </Button>
                </div>
            );
        }

        return (
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onUpdate}>
                    수정
                </Button>
            </div>
        );
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" href={ISO.SPECIALIZED_COMMITTEE} fontWeight="bold">
                목록
            </LinkButton>
            {randerComponents()}
        </section>
    );
};

export default BottomSection;
