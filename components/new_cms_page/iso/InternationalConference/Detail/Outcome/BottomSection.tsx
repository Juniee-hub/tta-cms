import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter, usePathname } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { insertMeetingResult } from '@/services/iso';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

interface Props {
    onSave?: () => void;
}

const BottomSection = ({ onSave }: Props) => {
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];

    const onRedirect = () => {
        router.push(ISO.INTERNATIONAL_CONFERENCE);
    };

    const handleSave = async () => {
        const confirmed = window.confirm('저장하시겠습니까?');
        if (!confirmed) return;

        if (!meetingNo || meetingNo === 'create') {
            toast({
                title: '오류',
                description: '회의 정보를 찾을 수 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        if (onSave) {
            onSave();
        } else {
            // 기본 저장 로직 (파일 업로드 후 실제 fileId로 교체 필요)
            setIsLoading(true);
            try {
                const response = await insertMeetingResult({
                    tbCbConfRef: Number(meetingNo),
                    fileId: '125', // TODO: 실제 파일 업로드 후 받은 ID 사용
                    title: '회의 결과', // TODO: 실제 제목으로 교체
                });

                // resultMsg에 "실패" 또는 "failed" 키워드가 있으면 실패로 간주
                const isSuccess = response.status === 200 && 
                                  response.result?.resultMsg && 
                                  !response.result.resultMsg.includes('실패') && 
                                  !response.result.resultMsg.toLowerCase().includes('fail');

                if (isSuccess) {
                    toast({
                        title: '성공',
                        description: response.result.resultMsg || '회의 결과가 저장되었습니다.',
                    });
                    router.push(ISO.INTERNATIONAL_CONFERENCE);
                } else {
                    toast({
                        title: '오류',
                        description: response.result?.resultMsg || '회의 결과 저장에 실패했습니다.',
                        variant: 'destructive',
                    });
                }
            } catch (error) {
                console.error('회의 결과 저장 실패:', error);
                toast({
                    title: '오류',
                    description: '회의 결과 저장 중 오류가 발생했습니다.',
                    variant: 'destructive',
                });
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.INTERNATIONAL_CONFERENCE}>
                목록
            </LinkButton>
            <Button 
                width="w-[120px]" 
                fontWeight="bold" 
                variant="navy" 
                onClick={handleSave}
                disabled={isLoading}
            >
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
