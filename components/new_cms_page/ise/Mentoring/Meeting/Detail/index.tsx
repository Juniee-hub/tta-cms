'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import BottomSection from './BottomSection';
import { useGetMeetingDetail } from '../../hooks';
import { ISE } from '@/constants/routes';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

const MentoringMeetingDetail = () => {
    const params = useParams();
    const mtrgCommSeq = params?.id as string;

    // 회의 상세 정보 조회
    const { data: meetingDetail, isLoading, refetch } = useGetMeetingDetail({ mtrgCommSeq }, !!mtrgCommSeq);

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!meetingDetail?.sj) {
                return '멘토링 회의 현황 관리';
            }
            return `멘토링회의_${meetingDetail.sj}`;
        },
    });

    // 파일 목록 조회
    const { data: fileList } = useGetCMSFileList({ 
        fileId: meetingDetail?.fileGrpSeq?.toString() || '' 
    });
    
    // 파일 다운로드
    const downloadMutation = useDownCMSFile();

    // 날짜 포맷팅
    const formatDateTime = (dateString?: string) => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toISOString().replace('T', ' ').substring(0, 19);
        } catch {
            return '-';
        }
    };

    // HTML 컨텐츠 렌더링
    const renderHtmlContent = (html?: string) => {
        if (!html) return '-';
        return <div dangerouslySetInnerHTML={{ __html: html }} />;
    };

    const handleFileDownload = (fileInfo: { fileId: number; originalName: string; groupId: number }) => {
        downloadMutation.mutate({
            fileId: String(fileInfo.fileId),
            groupId: String(fileInfo.groupId),
            type: 'common',
            fileName: fileInfo.originalName,
        });
    };

    if (isLoading) {
        return (
            <>
                <Title>멘토링 회의 현황 관리</Title>
                <div className="mt-4 flex items-center justify-center py-20 text-[15px] text-[#6D7882]">
                    로딩 중...
                </div>
            </>
        );
    }

    if (!meetingDetail) {
        return (
            <>
                <Title>멘토링 회의 현황 관리</Title>
                <div className="mt-4 flex flex-col items-center justify-center gap-4 py-20 text-[15px] text-[#6D7882]">
                    <div>회의 상세 정보를 찾을 수 없습니다.</div>
                    <div className="text-sm text-[#999]">
                        (시퀀스 번호: {mtrgCommSeq})
                    </div>
                    <div className="text-sm text-[#999]">
                        목록 데이터는 있지만 상세 정보가 등록되지 않았습니다.
                    </div>
                    <LinkButton 
                        width="w-[120px]" 
                        fontWeight="bold" 
                        href={ISE.MENTORING.MEETING}
                    >
                        목록으로
                    </LinkButton>
                </div>
            </>
        );
    }

    return (
        <>
            <div ref={contentRef}>
            <Title>멘토링 회의 현황 관리</Title>

            <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="회의명">
                    {meetingDetail.sj}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="멘토링">
                    {meetingDetail.mtrgRoomNm}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="멘토">
                    {meetingDetail.mentorNm}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="멘티">
                    {meetingDetail.menteeNm}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="작성자">
                    {meetingDetail.regNm}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="회의 내용">
                    {renderHtmlContent(meetingDetail.cont)}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="등록일">
                    {formatDateTime(meetingDetail.regDd)}
                </FormField>
                {meetingDetail.fileGrpSeq && (
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        {fileList && fileList.length > 0 ? (
                            <div className="flex flex-wrap gap-3">
                                {fileList.map((file) => (
                                    <Button
                                        key={file.fileId}
                                        width="w-fit"
                                        variant="fileDownloadBlue"
                                        fontWeight="bold"
                                        className="cursor-pointer px-4 max-w-full"
                                        leftIcon={<Image src="/cms/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
                                        onClick={() => handleFileDownload({
                                            fileId: file.fileId,
                                            originalName: file.originalName,
                                            groupId: file.groupId,
                                        })}
                                        disabled={downloadMutation.isPending}
                                    >
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="truncate">{file.originalName}</span>
                                            <Image
                                                src="/cms/assets/newIcon/download.svg"
                                                alt="download icon"
                                                width={12}
                                                height={13.5}
                                                className="ml-2 flex-shrink-0"
                                            />
                                            {downloadMutation.isPending && <span className="text-xs">(다운로드 중...)</span>}
                                        </div>
                                    </Button>
                                ))}
                            </div>
                        ) : (
                            <span className="text-sm text-gray-500">선택된 파일 없음</span>
                        )}
                    </FormField>
                )}
            </div>
            </div>
            <BottomSection mtrgCommSeq={mtrgCommSeq} refetch={refetch} onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default MentoringMeetingDetail;
