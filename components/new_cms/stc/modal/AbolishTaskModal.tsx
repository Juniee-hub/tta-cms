import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import Textarea from '@/components/ui/new-cms/Textarea';
import { useMutation } from '@tanstack/react-query';
import axios from '@/lib/axios';

// 이 모달은 표준화 추진 > 과제처리에서만 사용됨됨
interface ExceListItem {
    pk: string
    proposeNo: string
}

interface Props {
    execList?: ExceListItem[]
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function AbolishTaskModal({ onClose, execList }: Props) {
    const [reason, setReason] = useState(`폐지 사유 텍스트입니다.`);


    // TODO: API 
    const { mutateAsync: execMutationAsync } = useMutation({
        mutationFn: () => axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/exec/exec`, {
            // 과제폐지
            mode: 'delete',
            dealingCode: '',
            commitCode: '',
            reason,
            newContent: '',
            execList
        })
    })


    const AbolishReason = () => {
        return <Textarea name="과제폐지" height="h-[143px]" value={reason} onChange={(e) => setReason(e.currentTarget.value)} />;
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

    const onClickSaveButton = async () => {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO:  입력된 데이터 저장 및 상태값 과제 폐지(종료) 변경 기능
            try {
                await execMutationAsync();
            } catch (err) {

            }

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
    return <Modal title="과제폐지" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
