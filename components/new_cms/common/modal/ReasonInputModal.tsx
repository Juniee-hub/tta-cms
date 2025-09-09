import ModalLayout from './ModalLayout';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    type?: 'reject' | 'download';
    isOpen: boolean;
    onClose: () => void;
    width?: string;
    onSave?: () => void;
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

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title={title} width={width}>
            <Textarea name="reason" placeholder={placeholder} height="h-[240px]" />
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

export default ReasonInputModal;
