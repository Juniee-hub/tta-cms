import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

interface Props {
    state: string;
}

const BottomSection = ({ state }: Props) => {
    const isCreate = state === 'create';
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISE.MAIL.SEND_FORM_MANAGEMENT);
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
                <div className="flex w-full justify-end gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MAIL.SEND_FORM_MANAGEMENT}>
                        취소
                    </LinkButton>
                    <Button width="w-[120px]" fontWeight="bold" type="submit" variant="navy" onClick={(e: React.MouseEvent) => actions.onCreate(e)}>
                        등록
                    </Button>
                </div>
            );
        }

        return (
            <div className="flex w-full justify-between">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MAIL.SEND_FORM_MANAGEMENT}>
                    목록
                </LinkButton>
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                        삭제
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" type="submit" variant="navy" onClick={(e: React.MouseEvent) => actions.onUpdate(e)}>
                        수정
                    </Button>
                </div>
            </div>
        );
    };

    return <section className="mt-[34px] flex w-full items-center justify-between self-stretch">{randerComponents()}</section>;
};

export default BottomSection;
