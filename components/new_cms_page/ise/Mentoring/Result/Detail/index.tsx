'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';

const mockData = {
    name: '이경훈',
    birth: 'YYYY-MM-DD',
    affiliation: '소속명',
    position: '직위명',
};

const MentoringResultDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const mockAgreementFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '개인정보수집 이용동의서.jpg', { type: 'image/jpeg' });

    return (
        <>
            <Title>결과 관리</Title>

            <li className="ml-5 mt-5 text-base font-semibold">인적사항</li>
            <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="성명">
                    {mockData.name}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="생년월일">
                    {mockData.birth}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="소속">
                    {mockData.affiliation}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="직위">
                    {mockData.position}
                </FormField>
            </div>

            <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                    <FilePicker name="files" isDisabled selectedFiles={[mockFile]} hasPickerButton={false} isDownloadOnly isDownload />
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="개인정보수집 이용동의서">
                    <FilePicker name="files" isDisabled selectedFiles={[mockAgreementFile]} hasPickerButton={false} isDownloadOnly isDownload />
                </FormField>
            </div>
            <BottomSection />
        </>
    );
};

export default MentoringResultDetail;
