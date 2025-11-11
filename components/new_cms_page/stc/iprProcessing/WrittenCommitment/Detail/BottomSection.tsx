'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    iprPromiseDetail: any;
}

export default function BottomSection({ iprPromiseDetail }: Props) {
    const router = useRouter();

    const onClickListButton = () => {
        router.push('/stc/iprProcessing/writtenCommitment');
    };

    const onClickSaveButton = () => {
        //TODO: 관련 제안서,표준화과제,표준공고의 IPR 유무 상태값 변경
    };

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                접수확인
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
}
