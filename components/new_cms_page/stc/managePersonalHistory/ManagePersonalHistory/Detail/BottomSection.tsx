'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';
import Image from 'next/image';

const BottomSection = () => {
    const router = useRouter();

    function onClickListButton() {
        router.push('/stc/managePersonalHistory');
    }
    function onClickSearchModifyButton() {
        //TODO: 향후 이벤트 추가
    }
    function onClickRegisterNewButton() {
        //TODO: 향후 이벤트 추가
    }

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    left: (
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onClickSearchModifyButton}>
                                검색 / 수정
                            </Button>
                            <Button
                                width="w-[120px]"
                                fontWeight="bold"
                                variant="navy"
                                onClick={onClickRegisterNewButton}
                                leftIcon={<Image src="/cms/assets/icon/stc/PLUSWHITE.svg" alt="PLUSWHITE" width={24} height={24} unoptimized />}
                            >
                                신규입력
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
