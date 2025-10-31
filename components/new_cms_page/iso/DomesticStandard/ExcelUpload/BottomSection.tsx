import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { UseMutationResult } from '@tanstack/react-query';

type RowType = {
    file: File | null;
    fileName: string;
    version: string;
};

interface Props {
    rows: RowType[];
    uploadMutation: UseMutationResult<any, Error, File, unknown>;
}

const BottomSection = ({ rows, uploadMutation }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.DOMESTIC_STANDARD);
    };

    const handleSave = async () => {
        // 파일이 선택된 행만 필터링
        const filesWithData = rows.filter((row) => row.file !== null);

        if (filesWithData.length === 0) {
            alert('업로드할 파일을 선택해주세요.');
            return;
        }

        if (!window.confirm('업로드 하시겠습니까?')) {
            return;
        }

        try {
            // 각 파일 순차적으로 업로드
            for (const row of filesWithData) {
                if (row.file) {
                    await uploadMutation.mutateAsync(row.file);
                }
            }
            alert('모든 파일이 업로드되었습니다.');
            onRedirect();
        } catch (error) {
            console.error('업로드 중 오류:', error);
            // 에러는 mutation의 onError에서 처리됨
        }
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.DOMESTIC_STANDARD}>
                목록
            </LinkButton>
            <Button 
                width="w-[120px]" 
                fontWeight="bold" 
                variant="navy" 
                onClick={handleSave}
                disabled={uploadMutation.isPending || rows.length === 0}
            >
                {uploadMutation.isPending ? '업로드 중...' : '저장'}
            </Button>
        </section>
    );
};

export default BottomSection;
