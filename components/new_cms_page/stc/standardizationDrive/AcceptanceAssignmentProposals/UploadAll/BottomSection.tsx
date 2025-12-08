'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import Button from '@/components/ui/new-cms/Button';
import WrongDataModal from '@/components/new_cms/stc/modal/WrongDataModal';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    isError: boolean;
    onSave: () => void;
}
export default function BottomSection({ isError, onSave }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();

    const onClickCancelButton = () => {
        router.back();
    };
    const onClickSaveButton = () => {
        const confirm = window.confirm('저장 하시겠습니까?');
        if (confirm) {
            //TODO: 업로드한 엑셀 양식 파일을 사용자들이 작성한 형식에 맞게 변환하여 저장
            onSave();
        } else {
            //TODO: 형식에 맞지 않는 데이터인지 판별 로직 추가
            if (isError) {
                setIsModalOpen(true);
            }
        }
    };
    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickCancelButton}>
                            취소
                        </Button>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                저장
                            </Button>
                        </>
                    ),
                }}
            />

            {isModalOpen && <WrongDataModal onClose={setIsModalOpen} />}
        </>
    );
}
