import ModalLayout from './ModalLayout';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    type?: 'reject' | 'download';
    isOpen: boolean;
    onClose: () => void;
    width?: string;
    onSave?: () => void;
    reason?: string;
    onReasonChange?: (reason: string) => void;
}

const reasonType = {
    reject: {
        title: '반려 사유',
        placeholder: '반려 사유를 입력해주세요.',
        accessButtonText: '확인',
    },
    download: {
        title: '다운로드 사유',
        placeholder: '다운로드 사유를 입력해주세요.',
        accessButtonText: '제출',
    },
};

const ReasonInputModal = ({ type = 'reject', isOpen, onSave, onClose, width = 'w-[750px]', reason = '', onReasonChange }: Props) => {
    const { title, placeholder, accessButtonText } = reasonType[type];

    const handleSave = () => {
        if (!reason?.trim()) {
            alert('사유를 입력해주세요.');
            return;
        }
        if (onSave) {
            onSave();
        }
    };

    const handleClose = () => {
        if (onReasonChange) {
            onReasonChange(''); // 닫을 때 초기화
        }
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={handleClose} title={title} width={width}>
            <Textarea 
                name="reason" 
                placeholder={placeholder} 
                height="h-[240px]" 
                value={reason}
                onChange={(e) => onReasonChange?.(e.target.value)}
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
