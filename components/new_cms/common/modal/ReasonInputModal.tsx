import { useState } from 'react';
import ModalLayout from './ModalLayout';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    type?: 'reject' | 'download';
    isOpen: boolean;
    onClose: () => void;
    width?: string;
    onSave?: (reason: string) => void;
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

const ReasonInputModal = ({ type = 'reject', isOpen, onSave, onClose, width = 'w-[750px]' }: Props) => {
    const { title, placeholder, accessButtonText } = reasonType[type];
    const [reason, setReason] = useState('');

    const handleSave = () => {
        if (onSave) {
            onSave(reason);
        }
        setReason(''); // 저장 후 초기화
    };

    const handleClose = () => {
        setReason(''); // 닫을 때 초기화
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={handleClose} title={title} width={width}>
            <Textarea 
                name="reason" 
                placeholder={placeholder} 
                height="h-[240px]" 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
            />
            <div className="flex justify-center gap-[10px] pt-6">
                <Button width="w-[108px]" fontWeight="bold" variant="default" onClick={handleClose}>
                    닫기
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    {accessButtonText}
                </Button>
            </div>
        </ModalLayout>
    );
};

export default ReasonInputModal;
