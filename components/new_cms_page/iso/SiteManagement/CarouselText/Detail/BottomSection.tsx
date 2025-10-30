import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

interface Props {
    isCreate: boolean;
    onSubmit?: () => void;
    onDelete?: () => void;
    isLoading?: boolean;
}

const BottomSection = ({ isCreate, onSubmit, onDelete, isLoading }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.SITE_MANAGEMENT.CAROUSEL_TEXT);
    };

    const handleSubmit = () => {
        if (!confirm(isCreate ? '등록 하시겠습니까?' : '수정 하시겠습니까?')) {
            return;
        }
        if (onSubmit) {
            onSubmit();
        }
    };

    const handleDelete = () => {
        if (!confirm('삭제 하시겠습니까?')) {
            return;
        }
        if (onDelete) {
            onDelete();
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
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : '등록'}
                </Button>
            </section>
        );
    }

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.SITE_MANAGEMENT.CAROUSEL_TEXT}>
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
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : '수정'}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
