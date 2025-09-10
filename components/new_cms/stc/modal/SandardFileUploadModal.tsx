import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import { DragFileInput } from '../input/DragFileInput';
import FileDownload from '../../common/form/FileDownload';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function SandardFileUploadModal({ onClose }: Props) {
    const styles = {
        ctn: ``,
        text: `font-semibold text-[17px] text-center text-[#1e2124]`,
        fileCtn: `flex flex-col justify-center gap-3 grow bg-white pt-5 pl-5 pr-5 border-t-[1px] border-t-[#1e2124]`,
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
                    <p className={cn(styles.fileTitle)}>일괄처리에 사용될 파일 양식</p>
                    <FileDownload file={new File(['Hello World'], '양식다운로드', { type: 'application/pdf' })} />
                    <div className={cn(styles.infoCtn)}>
                        <p className={cn(styles.infoText)}>
                            1. 양식다운로드 버튼 클릭하여 양식 다운로드(양식 첫번째 줄(컬럼명)은 유지해주시기 바랍니다.){'\n'}2. 엑셀파일에 양식에 맞게 데이터 입력{'\n'}3. 파일선택을 하여 해당 엑셀
                            파일 선택{'\n'}4. 첨부한 엑셀 파일과 관련된 첨부 파일 업로드
                        </p>
                    </div>
                </div>
                <div className={cn(styles.fileCtn, styles.borderBottom)}>
                    <p className={cn(styles.fileTitle)}>
                        작성한 양식 업로드 <span className={cn(styles.gray)}>(다운로드한 양식만 업로드 가능)</span>
                    </p>
                    <DragFileInput borderColor="border-[#86AFF9]" />
                    <div className={cn(styles.infoCtn)}>
                        <p className={cn(styles.infoText)}>
                            1. 양식다운로드 버튼 클릭하여 양식 다운로드(양식 첫번째 줄(컬럼명)은 유지해주시기 바랍니다.){'\n'}2. 엑셀파일에 양식에 맞게 데이터 입력{'\n'}3. 파일선택을 하여 해당 엑셀
                            파일 선택{'\n'}4. 첨부한 엑셀 파일과 관련된 첨부 파일 업로드
                        </p>
                    </div>
                </div>
                <div className={cn(styles.fileCtn)}>
                    <p className={cn(styles.fileTitle)}>제안서 관련 첨부 파일 업로드</p>
                    <DragFileInput borderColor="border-[#86AFF9]" />
                    <div className={cn(styles.infoCtn)}>
                        <p className={cn(styles.infoText)}>
                            1. 양식다운로드 버튼 클릭하여 양식 다운로드(양식 첫번째 줄(컬럼명)은 유지해주시기 바랍니다.){'\n'}2. 엑셀파일에 양식에 맞게 데이터 입력{'\n'}3. 파일선택을 하여 해당 엑셀
                            파일 선택{'\n'}4. 첨부한 엑셀 파일과 관련된 첨부 파일 업로드
                        </p>
                    </div>
                </div>
            </div>
        );
    };

    const handleSave = () => {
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    저장
                </Button>
            </>
        );
    };
    return <Modal title="표준번호 일괄 업로드" onClose={onClose} width="w-[700px]" content={<Content />} bottom={<Bottom />} />;
}
