import ModalLayout from './ModalLayout';
import Button from '@/components/ui/new-cms/Button';
import React from 'react';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    type?: 'reject' | 'download';
    isOpen: boolean;
    onClose: () => void;
    width?: string;
    onSave?: () => void;
    reason: string;
    handleReasonChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

//TODO: 저장시 각 사용처에 따른 api 호출 필요

const reasonType = {
    reject: {
        title: '반려 사유',
        placeholder: '반려 사유를 입력해주세요.',
        accessButtonText: '저장',
    },
    download: {
        title: '다운로드 사유',
        placeholder: '',
        accessButtonText: '제출',
    },
};

const ReasonInputModalFor3GPP = ({ type = 'reject', isOpen, onSave, onClose, width = 'w-[750px]', reason, handleReasonChange }: Props) => {
    const { title, placeholder, accessButtonText } = reasonType[type];

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title={title} width={width}>
            <Input
                name={'reason'}
                value={reason}
                placeholder={placeholder}
                className={`h-[240px] p-1`}
                onChange={(e) => {
                    handleReasonChange(e);
                    console.log('rejectReason : ', e.target.value);
                }}
            />
            <div className="flex justify-center gap-[10px] pt-6">
                <Button width="w-[108px]" fontWeight="bold" variant="default" onClick={onClose}>
                    닫기
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onSave}>
                    {accessButtonText}
                </Button>
            </div>
        </ModalLayout>
    );
};

export default ReasonInputModalFor3GPP;
