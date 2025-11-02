import Button from '@/components/ui/new-cms/Button';
import { useRouter, usePathname } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { deleteExpertCommittee } from '../api';
import { useToast } from '@/hooks/use-toast';

interface Props {
    isCreate: boolean;
}

const BottomSection = ({ isCreate }: Props) => {
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();

    // URL에서 ID 추출
    const pathSegments = pathname?.split('/') || [];
    const committeeId = pathSegments[pathSegments.length - 1];

    const onRedirect = () => {
        router.push(ISO.SPECIALIZED_COMMITTEE);
    };

    const handleDelete = async () => {
        if (!window.confirm('삭제 하시겠습니까?')) {
            return;
        }

        try {
            await deleteExpertCommittee({ idx: committeeId });

            toast({
                title: '성공',
                description: '전문위원회가 삭제되었습니다.',
            });

            router.push(ISO.SPECIALIZED_COMMITTEE);
        } catch (error: any) {
            toast({
                title: '오류',
                description: error.message || '전문위원회 삭제에 실패했습니다.',
                variant: 'destructive',
            });
        }
    };

    const actions = {
        onCreate: () => {
            // 등록은 form submit으로 처리됨
        },
        onUpdate: () => {
            // 수정은 form submit으로 처리됨
        },
        onDelete: handleDelete,
    };

    const randerComponents = () => {
        if (isCreate) {
            return (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={() => router.push(ISO.SPECIALIZED_COMMITTEE)}>
                        취소
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onCreate}>
                        등록
                    </Button>
                </div>
            );
        }

        return (
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onUpdate}>
                    수정
                </Button>
            </div>
        );
    };

    return <section className="mt-[34px] flex w-full items-center justify-end self-stretch">{randerComponents()}</section>;
};

export default BottomSection;
