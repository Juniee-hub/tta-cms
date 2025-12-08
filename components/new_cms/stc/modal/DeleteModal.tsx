import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    selectedRows: string[];
    onDelete: () => void
}

export default function DeleteModal({ onClose, selectedRows, onDelete }: Props) {
    const styles = {
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
    };

    const Content = () => {
        return <p className={cn(styles.text)}>정말 삭제하시겠습니까?</p>;
    };

    const handleDelete = (selectedRows: string[]) => {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터 삭제 이벤트 추가
            onDelete();
        } else {
            window.alert('항목을 선택해 주세요.');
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
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={() => {
                        handleDelete(selectedRows);
                    }}
                >
                    삭제
                </Button>
            </>
        );
    };
    return <Modal title="" onClose={onClose} width="w-[600px]" content={<Content />} bottom={<Bottom />} />;
}
