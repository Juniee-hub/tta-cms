import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

interface Props {
    isCreate: boolean;
    onSubmit?: () => void;
    isLoading?: boolean;
}

const BottomSection = ({ isCreate, onSubmit, isLoading }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.INTERNATIONAL_CONFERENCE);
    };

    const actions = {
        onCreate: () => {
            if (!onSubmit) {
                return;
            }
            if (window.confirm('등록 하시겠습니까?')) {
                onSubmit();
            }
        },
        onUpdate: () => {
            if (!onSubmit) {
                return;
            }
            if (window.confirm('수정 하시겠습니까?')) {
                onSubmit();
            }
        },
        onDelete: () => {
            if (window.confirm('삭제 하시겠습니까?')) {
                onRedirect();
            }
        },
    };

    if (isCreate) {
        return (
            <section className="mt-[34px] flex w-full items-center justify-end gap-3 self-stretch">
                <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                    취소
                </Button>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={actions.onCreate}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : '등록'}
                </Button>
            </section>
        );
    }

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.INTERNATIONAL_CONFERENCE}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    삭제
                </Button>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={actions.onUpdate}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : '수정'}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
