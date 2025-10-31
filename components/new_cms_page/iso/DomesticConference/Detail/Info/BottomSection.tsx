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
        router.push(ISO.DOMESTIC_CONFERENCE);
    };

    const handleUpdate = () => {
        if (onSubmit) {
            onSubmit();
        }
    };

    const handleDelete = () => {
        if (window.confirm('삭제 하시겠습니까?')) {
            // TODO: 삭제 API 연결
            onRedirect();
        }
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
                    onClick={handleUpdate}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : '등록'}
                </Button>
            </section>
        );
    }

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.DOMESTIC_CONFERENCE}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red" 
                    onClick={handleDelete}
                    disabled={isLoading}
                >
                    삭제
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={handleUpdate}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : '수정'}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
