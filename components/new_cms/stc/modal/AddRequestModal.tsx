import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function AddRequestModal({ onClose }: Props) {
    const styles = {
        textarea: `flex flex-col gap-2.5 self-stretch h-[193px] bg-white px-3.5 py-[8.5px] rounded-[5px] border border-solid border-[#cdd1d0]`,
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
    };

    const Content = () => {
        return <textarea className={styles.textarea}></textarea>;
    };

    const handleSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO: 입력된 데이터 저장 및 상태값 보완사유 변경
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    저장
                </Button>
            </>
        );
    };
    return <Modal title="보완요청" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
