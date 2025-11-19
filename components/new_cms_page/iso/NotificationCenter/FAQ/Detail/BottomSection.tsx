import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

interface Props {
    isCreate: boolean;
    onCreate?: () => void;
    onUpdate?: () => void;
    onDelete?: () => void;
}

const BottomSection = ({ isCreate, onCreate, onUpdate, onDelete }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.NOTIFICATION_CENTER.FAQ);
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
            onConfirm('등록 하시겠습니까?', () => {
                if (onCreate) {
                    onCreate();
                }
            });
        },
        onUpdate: () => {
            onConfirm('수정 하시겠습니까?', () => {
                if (onUpdate) {
                    onUpdate();
                }
            });
        },
        onDelete: () => {
            onConfirm('삭제 하시겠습니까?', () => {
                if (onDelete) {
                    onDelete();
                }
            });
        },
    };

    if (isCreate) {
        return (
            <section className="mt-[34px] flex w-full items-center justify-between gap-3 self-stretch">
                <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                    목록
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onCreate}>
                    등록
                </Button>
            </section>
        );
    }

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.NOTIFICATION_CENTER.FAQ}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onUpdate}>
                    수정
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
