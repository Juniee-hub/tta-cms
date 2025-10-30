import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { DragFileInput } from '../input/DragFileInput';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function UploadAllModal({ onClose }: Props) {
    const styles = {
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
        fileCtn: `flex flex-col justify-center gap-3 grow bg-white pt-5 pl-5 pr-5 border-t-[1px] border-t-[#1e2124]`,
        fileTitle: `font-semibold text-[15px] `,
        gray: `text-[#6D7882]`,
        infoCtn: `flex  items-center gap-2.5 self-stretch px-5 pt-3.5 border-t-[1px] border-[#cdd1d0]`,
        infoText: `font-medium text-[13px]  text-[#6d7882] whitespace-pre-wrap`,
    };

    const Content = () => {
        return (
            <div className={cn(styles.fileCtn)}>
                <p className={cn(styles.fileTitle)}>
                    작성한 양식 업로드 <span className={cn(styles.gray)}>(다운로드한 양식만 업로드 가능)</span>
                </p>
                <DragFileInput borderColor="border-[#86AFF9]" />
                <div className={cn(styles.infoCtn)}>
                    <p className={cn(styles.infoText)}>1. 엑셀파일에 양식에 맞게 데이터 입력{'\n'}2. 파일선택을 하여 해당 엑셀 파일 선택</p>
                </div>
            </div>
        );
    };

    const onClickSaveButton = () => {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO: 업로드한 엑셀 양식 파일을 사용자들이 작성한 형식에 맞게 변환하여 저장
        } else {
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
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                    저장
                </Button>
            </>
        );
    };
    return <Modal title="표준번호 일괄 업로드" onClose={onClose} width="w-[700px]" content={<Content />} bottom={<Bottom />} />;
}
