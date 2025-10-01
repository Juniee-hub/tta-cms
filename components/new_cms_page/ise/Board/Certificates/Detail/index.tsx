'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import NewCmsIconSecret from '@/components/icon/new_cms/icon-secret';

const mockData = {
    title: 'txt',
    writer: 'tx',
    email: 'txt',
    registerDate: 'YYYY-MM-DD HH:MM:SS',
    isSecret: true,
    viewCount: 'n회',
    likeCount: 'n회',
    content: 'txt',
    adminName: 'txt(답변내용을 작성한 관리자명이 노출됩니다.)',
};

const BoardCertificatesDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <Title>증명서 발급 관리</Title>

            <section className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="제목">
                    {mockData.title}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="작성자">
                    {mockData.writer}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="이메일">
                    {mockData.email}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="작성일">
                    {mockData.registerDate}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="비밀 게시글">
                    <p>
                        {mockData.isSecret ? (
                            <span className="flex items-center gap-2">
                                <NewCmsIconSecret className="relative bottom-[2px]" /> 비밀 게시글
                            </span>
                        ) : (
                            '공개 게시글'
                        )}
                    </p>
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="조회수">
                    {mockData.viewCount}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="좋아요">
                    {mockData.likeCount}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="내용" className="h-[100px]">
                    {mockData.content}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                    <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="처리자">
                    {mockData.adminName}
                </FormField>
            </section>
            <BottomSection adminName={mockData.adminName} />
        </>
    );
};

export default BoardCertificatesDetail;
