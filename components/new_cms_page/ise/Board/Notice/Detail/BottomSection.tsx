import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

interface Props {
    isCreateMode?: boolean;
}

const BottomSection = ({ isCreateMode = false }: Props) => {
    const router = useRouter();

    const handleSubmit = () => {
        const form = document.getElementById('board-notice-form') as HTMLFormElement;
        if (form) {
            form.requestSubmit();
        }
    };

    const actions = {
        onCreate: (e: React.MouseEvent) => {
            e.preventDefault();
            const confirmed = window.confirm('등록 하시겠습니까?');
            if (confirmed) {
                handleSubmit();
            }
        },
        onUpdate: (e: React.MouseEvent) => {
            e.preventDefault();
            const confirmed = window.confirm('수정 하시겠습니까?');
            if (confirmed) {
                handleSubmit();
            }
        },
        onDelete: () => {
            const confirmed = window.confirm('삭제 하시겠습니까?');
            if (confirmed) {
                // TODO: 삭제 API 호출 구현 필요
                router.push(ISE.BOARD.NOTICE);
            }
        },
    };

    const randerComponents = () => {
        if (isCreateMode) {
            return (
                <div className="flex w-full justify-end gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.BOARD.NOTICE}>
                        취소
                    </LinkButton>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={(e: React.MouseEvent) => actions.onCreate(e)}>
                        등록
                    </Button>
                </div>
            );
        }

        return (
            <div className="flex w-full justify-between">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.BOARD.NOTICE}>
                    목록
                </LinkButton>
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                        삭제
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={(e: React.MouseEvent) => actions.onUpdate(e)}>
                        수정
                    </Button>
                </div>
            </div>
        );
    };

    return <section className="mt-[34px] flex w-full items-center justify-between self-stretch">{randerComponents()}</section>;
};

export default BottomSection;
