import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';

import Button from '@/components/ui/new-cms/Button';

import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function AbolishTaskModal({ onClose }: Props) {
    const AbolishReason = () => {
        return <Textarea name="과제폐지" height="h-[143px]" value={'폐지 사유 텍스트입니다.'} />;
    };

    const Content = () => {
        const styles = {
            ctn: `flex flex-col gap-6`,
        };
        return (
            <div className={cn(styles.ctn)}>
                <AbolishReason />
            </div>
        );
    };

    const handleSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO:  입력된 데이터 저장 및 상태값 과제 폐지(종료) 변경 기능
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
    return <Modal title="과제폐지" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
