'use client';
import Button from '@/components/ui/new-cms/Button';
import { usePathname, useRouter } from 'next/navigation';

type Props = {
    onDelete: () => void;
};

const BottomSection = ({ onDelete }: Props) => {
    const router = useRouter();
    const id = usePathname().split('/').slice(-1)[0];
    const dataFetchEnable = !!id && !isNaN(Number(id));

    const onCancledRegister = () => {
        router.back();
    };
    const onRegisterNew = () => {
        const isConfirmed = window.confirm('등록 하시겠습니까?');
        if (isConfirmed) {
        }
    };
    return (
        <section className="mt-[34px] flex items-center justify-end gap-[12px] self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onCancledRegister}>
                취소
            </Button>

            {dataFetchEnable && (
                <Button
                    width="w-[140px]"
                    fontWeight="bold"
                    variant="red"
                    onClick={() => {
                        const isConfirmed = window.confirm('삭제 하시겠습니까?');
                        if (isConfirmed) {
                            onDelete();
                        }
                    }}
                >
                    삭제
                </Button>
            )}

            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onRegisterNew} type="submit" form="articleForm">
                등록
            </Button>
        </section>
    );
};

// @ts-ignore
export default BottomSection;
