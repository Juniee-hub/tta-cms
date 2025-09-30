'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';

const mockData = {
    sender: '이메일',
    form: '발송폼명',
    title: '제목명',
    date: 'YYYY-MM-DD HH:MM:SS',
    status: '발송실패',
    content: 'txt',
    list: ['이름 email@email.com', '이름 email@email.com'],
};

const MailSendReservationDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <Title>메일발송 예약 관리</Title>

            <section className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="보낸사람">
                    {mockData.sender}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="발송폼">
                    {mockData.form}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="제목">
                    {mockData.title}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="발송일">
                    {mockData.date}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="상태">
                    <p className={`${mockData.status === '발송실패' ? 'text-[#D63D4A]' : mockData.status === '발송완료' ? 'text-[#0B50D0]' : 'text-[#1E2124]'}`}>{mockData.status}</p>
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="내용" className="h-[100px]">
                    {mockData.content}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                    <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                </FormField>
            </section>

            <section className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="발송 리스트">
                    <div className="flex gap-2">
                        {mockData.list.map((item) => (
                            <p key={item} className="rounded-[80px] bg-[#ECF2FE] p-[6px_14px]">
                                {item}
                            </p>
                        ))}
                    </div>
                </FormField>
            </section>

            <BottomSection />
        </>
    );
};

export default MailSendReservationDetail;
