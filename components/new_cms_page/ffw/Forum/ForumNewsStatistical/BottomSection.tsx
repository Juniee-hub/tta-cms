'use client';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';

const BottomSection = () => {
    const router = useRouter();
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton
                    width="w-[120px]"
                    fontWeight="bold"
                    href={'#'}
                    onClick={() => {
                        router.back();
                    }}
                >
                    목록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
