import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { useReactToPrint } from 'react-to-print';
import { domesticConferenceApi } from '../../api/domesticConference';
import { useToast } from '@/hooks/use-toast';

interface Props {
    no?: string;
    uploadedGroupId?: string | null;
    agendaFileId?: string | number;
    onSave?: () => void;
    onDelete?: () => void;
}

const BottomSection = ({ no, uploadedGroupId, agendaFileId, onSave, onDelete }: Props) => {
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();
    const contentRef = useRef(null);
    const handlePrint = useReactToPrint({ contentRef });
    const [isLoading, setIsLoading] = useState(false);

    const pathParts = pathname.split('/');
    const meetingNo = no || pathParts[pathParts.length - 1];

    const handleSave = async () => {
        const confirmed = window.confirm(agendaFileId ? '수정 하시겠습니까?' : '저장 하시겠습니까?');
        if (!confirmed) return;

        if (!meetingNo || meetingNo === 'create') {
            toast({
                title: '오류',
                description: '회의 정보를 찾을 수 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const targetGroupId = uploadedGroupId;
        if (!targetGroupId) {
            toast({
                title: '오류',
                description: '첨부파일을 등록해주세요.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);
        try {
            let response;
            if (agendaFileId) {
                // 수정
                response = await domesticConferenceApi.updateMeetingAgenda({
                    no: Number(meetingNo),
                    fileId: targetGroupId,
                });
            } else {
                // 등록
                response = await domesticConferenceApi.insertMeetingAgenda({
                    no: Number(meetingNo),
                    fileId: targetGroupId,
                });
            }

            // resultMsg에 "실패" 또는 "failed" 키워드가 있으면 실패로 간주
            const isSuccess = response.status === 200 &&
                response.result?.resultMsg &&
                !response.result.resultMsg.includes('실패') &&
                !response.result.resultMsg.toLowerCase().includes('fail');

            if (isSuccess) {
                toast({
                    title: '성공',
                    description: response.result.resultMsg || (agendaFileId ? '회의 안건이 수정되었습니다.' : '회의 안건이 저장되었습니다.'),
                });
                if (onSave) {
                    onSave();
                }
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

    const handleDelete = async () => {
        if (!meetingNo || meetingNo === 'create') {
            toast({
                title: '오류',
                description: '회의 정보를 찾을 수 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const confirmed = window.confirm('회의 안건을 삭제하시겠습니까?');
        if (!confirmed) return;

        setIsLoading(true);
        try {
            const response = await domesticConferenceApi.deleteMeetingAgenda({ no: Number(meetingNo) });

            const isSuccess = response.status === 200 &&
                response.result?.resultMsg &&
                !response.result.resultMsg.includes('실패') &&
                !response.result.resultMsg.toLowerCase().includes('fail');

            if (isSuccess) {
                toast({
                    title: '성공',
                    description: response.result.resultMsg || '회의 안건이 삭제되었습니다.',
                });
                if (onDelete) {
                    onDelete();
                }
            } else {
                toast({
                    title: '오류',
                    description: response.result?.resultMsg || '회의 안건 삭제에 실패했습니다.',
                    variant: 'destructive',
                });
            }
        } catch (error) {
            console.error('회의 안건 삭제 실패:', error);
            toast({
                title: '오류',
                description: '회의 안건 삭제 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const actions = {
        onSave: handleSave,
        onDelete: handleDelete,
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.DOMESTIC_CONFERENCE}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                {/*TODO: 인쇄 같은경우 안건 파일 기반으로 미리보기 팝업 호출 -> 안건 파일 기반 구현 필요 (api) 인쇄 연결 필요*/}
                <Button width="w-[120px]" fontWeight="bold" onClick={handlePrint}>
                    미리보기
                </Button>
                <div ref={contentRef} />
                {agendaFileId && (
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="destructive"
                        onClick={actions.onDelete}
                        disabled={isLoading}
                    >
                        삭제
                    </Button>
                )}
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={actions.onSave}
                    disabled={isLoading}
                >
                    {isLoading ? '처리중...' : (agendaFileId ? '수정' : '저장')}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
