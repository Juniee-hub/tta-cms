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

    const onDelete = () => {
        if (window.confirm('삭제 하시겠습니까?')) {
            router.push(ISE.CATEGORY.CODE_GROUP);
        }
    };

    const randerComponents = () => {
        if (isCreate) {
            return (
                <Button width="w-[120px]" fontWeight="bold" type="submit" variant="navy">
                    등록
                </Button>
            );
        }

        return (
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" type="submit" variant="navy">
                    수정
                </Button>
            </div>
        );
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.CATEGORY.CODE_GROUP}>
                    목록
                </LinkButton>
            </div>
            {randerComponents()}
        </section>
    );
};

export default BottomSection;
