'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const BottomSection = () => {
    const router = useRouter();
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-between self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    function handleMoveList() {
        router.push('/stc/managePersonalHistory');
    }

    // function handleSearchModify() {}
    // function handleRegisterNew() {}

    return (
        <>
            <section className={cn(styles.ctn)}>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleMoveList}>
                    목록
                </Button>
                {/* <div className="flex items-center gap-[12px]">
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleSearchModify}>
                        검색 / 수정
                    </Button>
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="navy"
                        onClick={handleRegisterNew}
                        leftIcon={<Image src="/assets/icon/stc/PLUSWHITE.svg" alt="PLUSWHITE" width={24} height={24} />}
                    >
                        신규입력
                    </Button>
                </div> */}
            </section>
        </>
    );
};

export default BottomSection;
