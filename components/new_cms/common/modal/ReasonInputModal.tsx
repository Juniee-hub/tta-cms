import ModalLayout from './ModalLayout';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    width?: string;
    onSave?: () => void;
}

//TODO: 저장시 각 사용처에 따른 api 호출 필요

const ReasonInputModal = ({ isOpen, onSave, onClose, title, width = 'w-[750px]' }: Props) => {
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title={title} width={width}>
            <Textarea name="reason" placeholder="반려사유를 입력해주세요." height="h-[240px]" />
            <div className="flex justify-center gap-[10px] pt-6">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onSave}>
                    저장
                </Button>
            </div>
        </ModalLayout>
    );
};

export default ReasonInputModal;
