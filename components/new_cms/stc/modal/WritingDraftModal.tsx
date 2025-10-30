import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function WritingDraftModal({ onClose }: Props) {
    const styles = {
        ctn: `flex items-center justify-center min-h-[80px]`,
        text: `font-medium text-[17px] text-center text-[#1e2124] whitespace-pre-wrap  leading-[150%]`,
    };

    const Content = () => {
        return (
            <div className={cn(styles.ctn)}>
                <p className={cn(styles.text)}>
                    초안작성중 상태값으로 변경할 수 없습니다.{'\n'}
                    (선택된 데이터가 운영위심의의 상태가 아닙니다.)
                </p>
            </div>
        );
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
    return <Modal title="초안작성중" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
