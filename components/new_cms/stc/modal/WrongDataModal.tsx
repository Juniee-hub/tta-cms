import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function WrongDataModal({ onClose }: Props) {
    const styles = {
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
    };

    const Content = () => {
        return <p className={cn(styles.text)}>데이터 형식이 올바르지 않습니다.</p>;
    };

    const Bottom = () => {
        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    확인
                </Button>
            </>
        );
    };
    return <Modal title="" onClose={onClose} width="w-[600px]" content={<Content />} bottom={<Bottom />} />;
}
