import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import LinkButton from '@/components/ui/new-cms/LinkButton';

interface Props {
    isCreate: boolean;
    onDelete?: () => void;
}

const BottomSection = ({ isCreate, onDelete }: Props) => {
    const router = useRouter();

    const randerComponents = () => {
        if (isCreate) {
            return (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={() => router.push(ISO.SPECIALIZED_COMMITTEE)}>
                        취소
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
                        등록
                    </Button>
                </div>
            );
        }

        return (
            <div className="flex gap-3">
                {onDelete && (
                    <Button width="w-[120px]" fontWeight="bold" variant="red" type="button" onClick={onDelete}>
                        삭제
                    </Button>
                )}
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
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
