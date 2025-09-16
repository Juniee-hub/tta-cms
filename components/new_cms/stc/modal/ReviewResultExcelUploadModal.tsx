import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import { DragFileInput } from '../input/DragFileInput';
import FileDownload from '../../common/form/FileDownload';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    onSave: React.Dispatch<SetStateAction<boolean>>;
}

export default function ReviewResultExcelUploadModal({ onClose, onSave }: Props) {
    const styles = {
        ctn: ``,
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
        fileCtn: `flex flex-col justify-center gap-3 grow bg-white py-5 px-2.5 border-t-[1px] border-t-[#1e2124]`,
        fileTitle: `font-semibold text-[15px] `,
        gray: `text-[#6D7882]`,
        infoCtn: `flex  items-center gap-2.5 self-stretch px-5 pt-3.5 border-t-[1px] border-[#cdd1d0]`,
        infoText: `font-medium text-[13px]  text-[#6d7882] whitespace-pre-wrap`,
        borderBottom: `border-b-[1px] border-[#cdd1d0]`,
    };
    const fakeFile = {
        name: 'example.pdf',
        url: 'https://example.com/files/example.pdf',
        type: 'application/pdf',
        size: 1024,
    };

    const Content = () => {
        return (
            <div>
                <div className={cn(styles.fileCtn, styles.borderBottom)}>
                    <DragFileInput />
                </div>
            </div>
        );
    };

    const handleSave = () => {
        onClose(false);
        onSave(true);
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    변경사항확인
                </Button>
            </>
        );
    };
    return <Modal title="검토결과 엑셀 업로드" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
