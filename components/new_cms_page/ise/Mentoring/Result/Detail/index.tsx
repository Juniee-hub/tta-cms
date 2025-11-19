'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { useGetResultDetail } from '../../hooks/useMentoringResultQueries';
import type { ResultDetail } from '../../api/mentoringResult';
import { ISE } from '@/constants/routes';

const MentoringResultDetail = () => {
    const params = useParams();
    const router = useRouter();
    
    const mtrgResultSeq = useMemo(() => {
        const value = (params as { id?: string | string[] })?.id;
        if (Array.isArray(value)) {
            return value[0];
        }
        return value ?? '';
    }, [params]);

    console.log('📍 [MentoringResultDetail] mtrgResultSeq:', mtrgResultSeq);

    // mtrgResultSeq가 없으면 목록으로 리다이렉트
    if (!mtrgResultSeq) {
        console.warn('⚠️ [MentoringResultDetail] mtrgResultSeq가 없습니다');
        router.push(ISE.MENTORING.RESULT);
        return null;
    }

    const numericResultSeq = Number(mtrgResultSeq) || 0;

    // React Query hook 사용
    const { 
        data: detailData, 
        isLoading, 
        isError,
        error,
        refetch,
    } = useGetResultDetail(
        { mtrgResultSeq }, 
        !!mtrgResultSeq
    );

    console.log('📊 [MentoringResultDetail] Query 상태:', {
        isLoading,
        isError,
        hasData: !!detailData,
        error,
    });

    const defaultDetail: ResultDetail = {
        mtrgResultSeq: numericResultSeq,
        nm: '',
        pstn: '',
        birtDd: '',
        unit: '',
        expSeq: 0,
        fileGrpSeq: null,
        agreementFileGrpSeq: null,
    };

    const displayDetail = detailData ?? defaultDetail;
    
    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!displayDetail.nm) {
                return '멘토링 결과 관리';
            }
            return `멘토링결과_${displayDetail.nm}`;
        },
    });

    const { data: fileList } = useGetCMSFileList({
        fileId: displayDetail.fileGrpSeq ? displayDetail.fileGrpSeq.toString() : '',
    });
    
    const { data: agreementFileList } = useGetCMSFileList({
        fileId: displayDetail.agreementFileGrpSeq ? displayDetail.agreementFileGrpSeq.toString() : '',
    });
    
    const downloadMutation = useDownCMSFile();

    const formatDate = (dateString?: string) => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toISOString().split('T')[0];
        } catch {
            return '-';
        }
    };

    const handleFileDownload = (fileInfo: { fileId: number; originalName: string; groupId: number }) => {
        downloadMutation.mutate({
            fileId: String(fileInfo.fileId),
            groupId: String(fileInfo.groupId),
            type: 'common',
            fileName: fileInfo.originalName,
        });
    };

    // 로딩 상태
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

    // 에러 상태
    if (isError) {
        return (
            <>
                <Title>결과 관리</Title>
                <div className="mt-4 flex flex-col items-center gap-3 rounded-md border border-dashed border-[#FFB4B4] bg-[#FFF5F5] p-6">
                    <p className="text-[15px] text-[#C53030] font-semibold">
                        상세 정보를 불러오는 중 오류가 발생했습니다.
                    </p>
                    {error && (
                        <p className="text-[13px] text-[#6D7882]">
                            {error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.'}
                        </p>
                    )}
                    <div className="flex gap-3 mt-2">
                        <Button 
                            variant="navy" 
                            width="w-[120px]" 
                            onClick={() => refetch()}
                        >
                            다시 시도
                        </Button>
                        <Button 
                            width="w-[120px]" 
                            onClick={() => router.push(ISE.MENTORING.RESULT)}
                        >
                            목록으로
                        </Button>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div ref={contentRef}>
                <Title>결과 관리</Title>

                <li className="ml-5 mt-5 text-base font-semibold">인적사항</li>
                <div className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="성명">
                        {displayDetail.nm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="생년월일">
                        {formatDate(displayDetail.birtDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="소속">
                        {displayDetail.unit || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="직위">
                        {displayDetail.pstn || '-'}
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
                                        leftIcon={
                                            <Image 
                                                src="/cms/assets/newIcon/file.svg" 
                                                alt="file icon" 
                                                width={20} 
                                                height={20} 
                                                className="text-[#1E2124] flex-shrink-0" 
                                            />
                                        }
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
                                            {downloadMutation.isPending && (
                                                <span className="text-xs">(다운로드 중...)</span>
                                            )}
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
                                        leftIcon={
                                            <Image 
                                                src="/cms/assets/newIcon/file.svg" 
                                                alt="file icon" 
                                                width={20} 
                                                height={20} 
                                                className="text-[#1E2124] flex-shrink-0" 
                                            />
                                        }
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
                                            {downloadMutation.isPending && (
                                                <span className="text-xs">(다운로드 중...)</span>
                                            )}
                                        </div>
                                    </Button>
                                ))}
                            </div>
                        ) : (
                            <span className="text-sm text-gray-500">선택된 파일 없음</span>
                        )}
                    </FormField>
                </div>
            </div>
            
            <BottomSection 
                mtrgResultSeq={mtrgResultSeq} 
                onPdf={handlePrint} 
                isPdfLoading={isProcessing} 
                onRefetch={refetch}
            />
        </>
    );
};

export default MentoringResultDetail;