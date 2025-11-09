'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';
import { useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';

interface Props {
    yyActPlanSeq: string;
    fileId: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ yyActPlanSeq, fileId, onPdf, isPdfLoading = false }: Props) => {
    const { toast } = useToast();
    const downloadMutation = useDownCMSFile();

    const handlePDF = () => {
        if (onPdf) {
            onPdf();
            return;
        }

        if (!fileId) {
            toast({
                title: '알림',
                description: 'PDF 파일이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        // PDF 파일 다운로드
        downloadMutation.mutate({
            fileId: fileId,
            groupId: fileId, // groupId가 별도로 없으면 fileId 사용
            type: 'common',
            fileName: `연간활동계획서_${yyActPlanSeq}.pdf`,
        });
    };

    const isPrinting = !!onPdf;
    const isDisabled = (!isPrinting && (!fileId || downloadMutation.isPending)) || isPdfLoading;

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}>
                    목록
                </LinkButton>
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handlePDF} disabled={isDisabled}>
                    {isPdfLoading
                        ? 'PDF 생성 중...'
                        : downloadMutation.isPending && !isPrinting
                        ? 'PDF 다운로드 중...'
                        : 'PDF'}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
