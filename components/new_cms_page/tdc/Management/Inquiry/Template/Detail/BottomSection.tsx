'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';

const BottomSection = () => {
    const router = useRouter();

    const submitAction = (message: string, e: React.MouseEvent) => {
        const confirmed = window.confirm(message);

        if (!confirmed) {
            e.preventDefault();
            return;
        }

        // 가장 가까운 form을 찾아 강제 제출
        const form = (e.currentTarget as HTMLElement).closest('form') as HTMLFormElement | null;
        if (form) {
            // preventDefault가 걸려있을 수 있으므로 직접 제출
            e.preventDefault();
            form.requestSubmit(); // RHF의 onSubmit이 정상 실행됨
        }
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-end self-stretch">
            <div className="flex gap-3">
                <LinkButton
                    width="w-[120px]"
                    fontWeight="bold"
                    href={'#'}
                    onClick={(e) => {
                        e.preventDefault();
                        router.back();
                    }}
                >
                    취소
                </LinkButton>
                <Button type={'submit'} width="w-[120px]" fontWeight="bold" variant="navy" onClick={(e) => submitAction('저장하시겠습니까?', e)}>
                    저장
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
