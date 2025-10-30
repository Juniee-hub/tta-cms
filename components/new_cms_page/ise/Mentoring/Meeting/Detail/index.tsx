'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';

const mockData = {
    meetingName: 'ISO TC307 블록체인 감사 지침 국제표준개발 멘토링',
    mentor: '멘토명',
    mentee: '멘티명',
    writer: '작성자 명',
    content: 'ISO',
    date: 'YYYY-MM-DD HH:MM:SS',
};

const MentoringMeetingDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <Title>멘토링 회의 현황 관리</Title>

            <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="회의명">
                    {mockData.meetingName}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="멘토">
                    {mockData.mentor}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="멘티">
                    {mockData.mentee}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="작성자">
                    {mockData.writer}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="회의 내용">
                    {mockData.content}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="회의 날짜">
                    {mockData.date}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                    <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                </FormField>
            </div>
            <BottomSection />
        </>
    );
};

export default MentoringMeetingDetail;
