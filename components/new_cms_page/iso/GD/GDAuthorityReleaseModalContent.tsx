import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const GDAuthorityReleaseModalContent = ({ isOpen, onClose }: Props) => {
    const onRelease = () => {
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="">
            <section className="flex w-[510px] flex-col items-center gap-6">
                <h3 className="h-16 text-[17px] font-medium">선택한 위원의 GD 권한을 해제 하시겠습니까?</h3>
                <div className="flex w-full items-center justify-center gap-[10px]">
                    <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                        취소
                    </Button>
                    <Button width="w-[108px]" variant="navy" fontWeight="bold" onClick={onRelease}>
                        GD 해제
                    </Button>
                </div>
            </section>
        </ModalLayout>
    );
};

export default GDAuthorityReleaseModalContent;
