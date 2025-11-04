import ModalLayout from './ModalLayout';
import Button from '@/components/ui/new-cms/Button';
import React from 'react';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    type?: 'reject' | 'download';
    isOpen: boolean;
    onClose: () => void;
    width?: string;
    onSave?: () => void;
    reason: string;
    handleReasonChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    isError: boolean;
    setIsError: (flag: boolean) => void;
}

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

const ReasonInputModalFor3GPP = ({ type = 'reject', isOpen, onSave, onClose, width = 'w-[750px]', reason, handleReasonChange, isError, setIsError }: Props) => {
    const { title, placeholder, accessButtonText } = reasonType[type];

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title={title} width={width}>
            <div className={'flex flex-col gap-[10px]'}>
                <Input
                    name={'reason'}
                    value={reason}
                    placeholder={placeholder}
                    className={`h-[240px] p-1`}
                    onChange={(e) => {
                        handleReasonChange(e);
                        if (e.target.value.length > 0) {
                            setIsError(false);
                        }
                    }}
                />
                {isError && <span className="p-[10px] text-sm text-red-500">반려 사유를 입력하세요.</span>}
            </div>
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
