'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';
import WrongDataModal from '@/components/new_cms/stc/modal/WrongDataModal';

interface Props {
    isError: boolean;
}
export default function BottomSection({ isError }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();
    const styles = { ctn: `flex justify-between items-center w-full` };
    const handleCancel = () => {
        router.back();
    };
    const handleSave = () => {
        const confirm = window.confirm('저장 하시겠습니까?');
        if (confirm) {
            //TODO: 업로드한 엑셀 양식 파일을 사용자들이 작성한 형식에 맞게 변환하여 저장
        } else {
            //TODO: 형식에 맞지 않는 데이터인지 판별 로직 추가
            if (isError) {
                setIsModalOpen(true);
            }
        }
    };
    return (
        <>
            <div className={cn(styles.ctn)}>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleCancel}>
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    저장
                </Button>
            </div>
            {isModalOpen && <WrongDataModal onClose={setIsModalOpen} />}
        </>
    );
}
