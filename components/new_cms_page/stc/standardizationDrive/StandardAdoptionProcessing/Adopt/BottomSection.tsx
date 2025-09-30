'use client';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useRouter } from 'next/navigation';

const BottomSection = () => {
    const router = useRouter();

    function onClickRedirectButton() {
        router.refresh();
    }

    function onClickSaveButton() {
        //TODO: - 표준총회 회의차수, 입력된 데이터 저장 및 선택된 데이터 상태값 채택 변경 기능
    }

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,

                    left: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickRedirectButton}>
                                다시
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                확인
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
