import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

interface Props {
    isCreate: boolean;
}

const BottomSection = ({ isCreate }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.MAIL_SENDER.TEMPLATE_MANAGEMENT);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        create: () => {
            onConfirm('등록하시겠습니까?', onRedirect);
        },
        delete: () => {
            onConfirm('삭제하시겠습니까?', onRedirect);
        },
        edit: () => {
            onConfirm('수정하시겠습니까?', onRedirect);
        },
    };

    if (isCreate) {
        return (
            <section className="mt-[34px] flex w-full items-end justify-end gap-3 self-stretch">
                <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.create}>
                    등록
                </Button>
            </section>
        );
    }

    return (
        <section className="mt-[34px] flex w-full items-end justify-between self-stretch">
            <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                목록
            </Button>
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.delete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.edit}>
                    수정
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
