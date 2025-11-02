import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { deleteContribution } from '@/services/iso';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

interface Props {
    isCreate: boolean;
    contributionNo?: number;
    onCreate?: () => void;
    onUpdate?: () => void;
}

const BottomSection = ({ isCreate, contributionNo, onCreate, onUpdate }: Props) => {
    const router = useRouter();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const onRedirect = () => {
        router.push(ISO.INTERNATIONAL_CONFERENCE);
    };

    const handleDelete = async () => {
        if (!contributionNo) {
            toast({
                title: '오류',
                description: '삭제할 기고서 정보를 찾을 수 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const confirmed = window.confirm('삭제하시겠습니까?');
        if (!confirmed) return;

        setIsLoading(true);
        try {
            const response = await deleteContribution(contributionNo, 'A', 'A');
            
            // resultMsg에 "실패" 또는 "failed" 키워드가 있으면 실패로 간주
            const isSuccess = response.status === 200 && 
                              response.result?.resultMsg && 
                              !response.result.resultMsg.includes('실패') && 
                              !response.result.resultMsg.toLowerCase().includes('fail');
            
            if (isSuccess) {
                toast({
                    title: '성공',
                    description: response.result.resultMsg || '기고서가 삭제되었습니다.',
                });
                router.back();
            } else {
                toast({
                    title: '오류',
                    description: response.result?.resultMsg || '기고서 삭제에 실패했습니다.',
                    variant: 'destructive',
                });
            }
        } catch (error) {
            console.error('기고서 삭제 실패:', error);
            toast({
                title: '오류',
                description: '기고서 삭제 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const actions = {
        onCreate: onCreate || (() => {}),
        onUpdate: onUpdate || (() => {}),
        onDelete: handleDelete,
    };

    if (isCreate) {
        return (
            <section className="mt-[34px] flex w-full items-center justify-end gap-3 self-stretch">
                <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onCreate}>
                    등록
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onUpdate}>
                    수정
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
