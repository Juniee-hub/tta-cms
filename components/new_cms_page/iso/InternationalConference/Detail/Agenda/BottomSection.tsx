import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { useReactToPrint } from 'react-to-print';
import { insertMeetingAgenda } from '@/services/iso';
import { useToast } from '@/hooks/use-toast';

const BottomSection = () => {
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();
    const contentRef = useRef(null);
    const handlePrint = useReactToPrint({ contentRef });
    const [isLoading, setIsLoading] = useState(false);
    
    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];

    const onRedirect = () => {
        router.push(ISO.INTERNATIONAL_CONFERENCE);
    };

    const handleSave = async () => {
        const confirmed = window.confirm('저장 하시겠습니까?');
        if (!confirmed) return;

        if (!meetingNo || meetingNo === 'create') {
            toast({
                title: '오류',
                description: '회의 정보를 찾을 수 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);
        try {
            // TODO: fileId는 실제 업로드된 파일 ID로 교체 필요
            const response = await insertMeetingAgenda({
                no: Number(meetingNo),
                fileId: '125', // 임시값, 실제로는 파일 업로드 후 받은 ID 사용
            });

            // resultMsg에 "실패" 또는 "failed" 키워드가 있으면 실패로 간주
            const isSuccess = response.status === 200 && 
                              response.result?.resultMsg && 
                              !response.result.resultMsg.includes('실패') && 
                              !response.result.resultMsg.toLowerCase().includes('fail');

            if (isSuccess) {
                toast({
                    title: '성공',
                    description: response.result.resultMsg || '회의 안건이 저장되었습니다.',
                });
                router.push(ISO.INTERNATIONAL_CONFERENCE);
            } else {
                toast({
                    title: '오류',
                    description: response.result?.resultMsg || '회의 안건 저장에 실패했습니다.',
                    variant: 'destructive',
                });
            }
        } catch (error) {
            console.error('회의 안건 저장 실패:', error);
            toast({
                title: '오류',
                description: '회의 안건 저장 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const actions = {
        onSave: handleSave,
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.INTERNATIONAL_CONFERENCE}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                {/*TODO: 인쇄 같은경우 안건 파일 기반으로 미리보기 팝업 호출 -> 안건 파일 기반 구현 필요 (api) 인쇄 연결 필요*/}
                <Button width="w-[120px]" fontWeight="bold" onClick={handlePrint}>
                    미리보기
                </Button>
                <div ref={contentRef} />
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onSave}>
                    저장
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
