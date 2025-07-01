import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import FormImgFile from '@/components/new_cms/common/form/FormImgFile';
import Button from '@/components/ui/new-cms/Button';
import { ButtonVariantType } from '@/lib/buttonClass';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

interface UploadErrorModalContentProps {
    isOpen: boolean;
    onClose: () => void;
}

const UploadErrorModalContent = ({ isOpen, onClose }: UploadErrorModalContentProps) => {
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose}>
            <h3 className="w-[600px] text-center text-[17px] font-semibold">요청한 값이 부족하거나 올바르지 않습니다.</h3>
            <Button width="w-[108px]" fontWeight="bold" onClick={onClose} className="mt-6 place-self-center">
                닫기
            </Button>
        </ModalLayout>
    );
};

const FileUploadModalContent = ({ isOpen, onClose }: Props) => {
    const [isUploadErrorModalOpen, setIsUploadErrorModalOpen] = useState(false);

    const actions = [
        {
            label: '취소',
            width: 'w-[108px]',
            variant: 'default',
            onClick: onClose,
        },
        {
            label: '저장',
            width: 'w-[108px]',
            variant: 'navy',
            onClick: () => {
                const confirm = window.confirm('저장하시겠습니까?');
                if (confirm) {
                    //TODO: 파일 업로드 API 로직 추가 필요
                    return setIsUploadErrorModalOpen(true);
                }

                return;
            },
        },
    ];
    return (
        <ModalLayout title="파일 업로드" isOpen={isOpen} onClose={onClose}>
            <div className="text-[15px]">
                <div className="border-t border-[#052561]" />
                <section className="flex min-w-[710px] border-b">
                    <h3 className="w-[180px] place-content-center bg-[#F4F5F6] p-[10px_24px] font-bold">첨부파일</h3>
                    <div className="flex-[1_1_0] p-[10px]">
                        <FormImgFile name="file" isPreview={false} hasDiscription={false} accept=".txt,.doc,.docx,.pdf" />
                    </div>
                </section>

                <section>
                    <div className="mt-[15px] pl-2 text-[#58616A]">
                        <li>확장자가 txt, doc, docx, pdf 인 파일만 가능합니다.</li>
                        <li>사이즈가 100MB 이내인 파일만 가능합니다.</li>
                    </div>
                </section>

                <section className="mt-6 flex justify-center gap-[10px]">
                    {actions.map((action) => (
                        <Button key={action.label} width={action.width} variant={action.variant as ButtonVariantType} fontWeight="bold" onClick={action.onClick}>
                            {action.label}
                        </Button>
                    ))}
                </section>
            </div>
            {isUploadErrorModalOpen && <UploadErrorModalContent isOpen={isUploadErrorModalOpen} onClose={() => setIsUploadErrorModalOpen(false)} />}
        </ModalLayout>
    );
};

export default FileUploadModalContent;
