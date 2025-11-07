'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';
import { useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';

interface Props {
    yyActPlanSeq: string;
    fileId: string;
}

const BottomSection = ({ yyActPlanSeq, fileId }: Props) => {
    const { toast } = useToast();
    const downloadMutation = useDownCMSFile();

    const handlePDF = () => {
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

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}>
                    목록
                </LinkButton>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue"
                    onClick={handlePDF}
                    disabled={!fileId || downloadMutation.isPending}
                >
                    {downloadMutation.isPending ? 'PDF 다운로드 중...' : 'PDF'}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
