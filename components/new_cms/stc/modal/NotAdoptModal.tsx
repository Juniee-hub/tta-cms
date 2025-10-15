import React, { SetStateAction } from 'react';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function NotAdoptModal({ onClose }: Props) {
    const styles = {
        textarea: `flex flex-col gap-2.5 self-stretch h-[193px] bg-white px-3.5 py-[8.5px] rounded-[5px] border border-solid border-[#cdd1d0]`,
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
    };

    const Content = () => {
        return <Textarea className={styles.textarea} name="채택불가 사유"></Textarea>;
    };

    const onClickSaveButton = () => {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO: 입력된 데이터 저장 및 상태값 채택불가 변경 - 선택된 데이터에 대한 상태값 ‘채택불가’ 변경 및 채택 불가 메일 발송
        } else {
        }
    };

    const Bottom = () => {
        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    닫기
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                    저장
                </Button>
            </>
        );
    };
    return <Modal title="채택불가 사유입력" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
