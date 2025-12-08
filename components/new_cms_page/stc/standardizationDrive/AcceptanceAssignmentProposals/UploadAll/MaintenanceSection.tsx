'use client';
import { SetStateAction, useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { SectionTitle } from '@/components/new_cms/stc/text';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { DragFileInput } from '@/components/new_cms/stc/input';
import WrongFileModal from '@/components/new_cms/stc/modal/WrongFileModal';
import { UploadExcelData } from '.';

const styles = {
    ctn: `flex flex-col justify-center gap-3 grow bg-white px-6 py-5 border-b border-[#cdd1d0]`,
    title: `font-semibold text-[15px]  text-[#131416]`,
    innerTitle: `font-semibold text-[15px] text-[#6D7882]`,
    infoCtn: `flex flex-col   self-stretch px-6 py-3.5`,
    infoText: `font-medium text-[13px]  text-[#6d7882]`,
};

const FileForm = () => {
    const CONTENT_TITLE = `일괄처리에 사용될 파일 양식`;

    const onClickDownloadFormButton = () => {
        //TODO: 클릭 시 엑셀 형태의 양식 파일 다운로드
    };

    return (
        <div className={cn(styles.ctn)}>
            <p className={cn(styles.title)}>{CONTENT_TITLE} </p>
            <Button width="w-[136px]" fontWeight="bold" variant="default" onClick={onClickDownloadFormButton}>
                <Image src="/cms/assets/icon/stc/DOWNLOADBLUE.svg" alt="DOWNLOADBLUE" width={24} height={24} unoptimized />
                양식다운로드
            </Button>
        </div>
    );
};

interface UploadFormType {
    uploadExcelData: UploadExcelData;
    setUploadExcelData: React.Dispatch<SetStateAction<UploadExcelData>>;
    setIsModalOpen: React.Dispatch<SetStateAction<boolean>>;
}
const UploadForm = ({ uploadExcelData, setUploadExcelData, setIsModalOpen }: UploadFormType) => {
    const CONTENT_TITLE = `작성한 양식 업로드`;
    const CONTENT_INNER_TITLE = `(다운로드한 양식만 업로드 가능)`;

    return (
        <div className={cn(styles.ctn)}>
            <p className={cn(styles.title)}>
                {CONTENT_TITLE} {CONTENT_INNER_TITLE && <span className={cn(styles.innerTitle)}>{CONTENT_INNER_TITLE}</span>}
            </p>
            <DragFileInput multiple={false} innerClassName="p-6" onFiles={(files) => {
                setUploadExcelData({
                    ...uploadExcelData,
                    uploadExcel: files[0]
                })
            }} accept=".xls,.xlsx" setIsModalOpen={setIsModalOpen} />
        </div>
    );
};


const UploadFile = ({ uploadExcelData, setUploadExcelData }: Omit<UploadFormType, 'setIsModalOpen'>) => {
    const CONTENT_TITLE = `제안서 관련 첨부 파일 업로드`;

    return (
        <div className={cn(styles.ctn)}>
            <p className={cn(styles.title)}>{CONTENT_TITLE}</p>
            <DragFileInput multiple={false} innerClassName="p-6" onFiles={(files) => {
                setUploadExcelData({
                    ...uploadExcelData,
                    file: [...files]
                })
            }} />
        </div>
    );
};
const Info = () => {
    const id = useId();
    const INFO = [
        `1. 양식다운로드 버튼 클릭하여 양식 다운로드(양식 첫번째 줄(컬럼명)은 유지해주시기 바랍니다.)`,
        `2. 엑셀파일에 양식에 맞게 데이터 입력`,
        `3. 파일선택을 하여 해당 엑셀 파일 선택`,
        `4. 첨부한 엑셀 파일과 관련된 첨부 파일 업로드`,
    ];
    return (
        <ul className={cn(styles.infoCtn)}>
            {INFO.map((item, idx) => (
                <li key={idx + id} className={cn(styles.infoText)}>
                    {item}
                </li>
            ))}
        </ul>
    );
};


interface Props {
    uploadExcelData: UploadExcelData;
    setUploadExcelData: React.Dispatch<SetStateAction<UploadExcelData>>;
}

export default function MaintenanceSection({ uploadExcelData, setUploadExcelData }: Props) {
    const SECTION_TITLE = `과제 제안 일괄 업로드(유지보수)`;
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div>
                <SectionTitle>{SECTION_TITLE}</SectionTitle>
                <FileForm />
                <UploadForm uploadExcelData={uploadExcelData} setUploadExcelData={setUploadExcelData} setIsModalOpen={setIsModalOpen} />
                <UploadFile uploadExcelData={uploadExcelData} setUploadExcelData={setUploadExcelData} />
                <Info />
            </div>
            {isModalOpen && <WrongFileModal onClose={setIsModalOpen} />}
        </>
    );
}
