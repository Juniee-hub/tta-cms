'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import BottomSection from './BottomSection';
import { useGetResultDetail } from '../../hooks';
import { ISE } from '@/constants/routes';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

const MentoringResultDetail = () => {
    const params = useParams();
    const mtrgResultSeq = params?.id as string;

    // 결과 상세 정보 조회
    const { data: resultDetail, isLoading, refetch } = useGetResultDetail({ mtrgResultSeq }, !!mtrgResultSeq);

    // 첨부파일 목록 조회
    const { data: fileList } = useGetCMSFileList({ 
        fileId: resultDetail?.fileGrpSeq?.toString() || '' 
    });
    
    // 개인정보수집 이용동의서 파일 목록 조회
    const { data: agreementFileList } = useGetCMSFileList({ 
        fileId: resultDetail?.agreementFileGrpSeq?.toString() || '' 
    });
    
    // 파일 다운로드
    const downloadMutation = useDownCMSFile();

    // 날짜 포맷팅
    const formatDate = (dateString?: string) => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toISOString().split('T')[0];
        } catch {
            return '-';
        }
    };

    if (isLoading) {
        return (
            <>
                <Title>결과 관리</Title>
                <div className="mt-4 flex items-center justify-center py-20 text-[15px] text-[#6D7882]">
                    로딩 중...
                </div>
            </>
        );
    }

    if (!resultDetail) {
        return (
            <>
                <Title>결과 관리</Title>
                <div className="mt-4 flex flex-col items-center justify-center gap-4 py-20 text-[15px] text-[#6D7882]">
                    <div>결과 상세 정보를 찾을 수 없습니다.</div>
                    <div className="text-sm text-[#999]">
                        (시퀀스 번호: {mtrgResultSeq})
                    </div>
                    <div className="text-sm text-[#999]">
                        목록 데이터는 있지만 상세 정보가 등록되지 않았습니다.
                    </div>
                    <LinkButton 
                        width="w-[120px]" 
                        fontWeight="bold" 
                        href={ISE.MENTORING.RESULT}
                    >
                        목록으로
                    </LinkButton>
                </div>
            </>
        );
    }

    const handleFileDownload = (fileInfo: { fileId: number; originalName: string; groupId: number }) => {
        downloadMutation.mutate({
            fileId: String(fileInfo.fileId),
            groupId: String(fileInfo.groupId),
            type: 'common',
            fileName: fileInfo.originalName,
        });
    };

    return (
        <>
            <Title>결과 관리</Title>

            <li className="ml-5 mt-5 text-base font-semibold">인적사항</li>
            <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="성명">
                    {resultDetail.nm}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="생년월일">
                    {formatDate(resultDetail.birtDd)}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="소속">
                    {resultDetail.unit}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="직위">
                    {resultDetail.pstn}
                </FormField>
            </div>

            <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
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
                                    leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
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
                                            src="/assets/newIcon/download.svg"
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
                <FormField labelColor="bg-[#ECF2FE]" label="개인정보수집 이용동의서">
                    {agreementFileList && agreementFileList.length > 0 ? (
                        <div className="flex flex-wrap gap-3">
                            {agreementFileList.map((file) => (
                                <Button
                                    key={file.fileId}
                                    width="w-fit"
                                    variant="fileDownloadBlue"
                                    fontWeight="bold"
                                    className="cursor-pointer px-4 max-w-full"
                                    leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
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
                                            src="/assets/newIcon/download.svg"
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
            </div>
            <BottomSection mtrgResultSeq={mtrgResultSeq} refetch={refetch} />
        </>
    );
};

export default MentoringResultDetail;
