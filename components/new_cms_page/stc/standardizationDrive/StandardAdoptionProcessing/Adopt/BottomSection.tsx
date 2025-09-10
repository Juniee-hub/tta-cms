'use client';
import Button from '@/components/ui/new-cms/Button';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const BottomSection = () => {
    const router = useRouter();

    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-between self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    function handleRedirect() {
        router.refresh();
    }

    function handleSave() {
        //TODO: - 표준총회 회의차수, 입력된 데이터 저장 및 선택된 데이터 상태값 채택 변경 기능
    }

    return (
        <>
            <section className={cn(styles.ctn)}>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleRedirect}>
                    다시
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    확인
                </Button>
            </section>
        </>
    );
};

export default BottomSection;
