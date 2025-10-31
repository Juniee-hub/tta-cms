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
        router.push(ISO.CODE_MANAGEMENT.CODE_DETAIL);
    };

    const handleCreate = () => {
        if (onCreate) {
            onCreate();
        } else {
            const confirmed = window.confirm('등록 하시겠습니까?');
            if (confirmed) {
                onRedirect();
            }
        }
    };

    if (isCreate) {
        return (
            <section className="mt-[34px] flex w-full items-center justify-end gap-3 self-stretch">
                <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleCreate}>
                    등록
                </Button>
            </section>
        );
    }

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.CODE_MANAGEMENT.CODE_DETAIL}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onUpdate}>
                    수정
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
