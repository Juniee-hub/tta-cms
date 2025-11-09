'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import BottomSection from './BottomSection';
import { useIseExpertActivitiesApi, PlanDetail } from '@/components/new_cms_page/ise/StandardizationExpertActivities/api/expertActivities';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

const MentoringPlanDetail = () => {
    const params = useParams();
    const id = params?.id as string;
    const [planDetail, setPlanDetail] = useState<PlanDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [targetStandardizationOrgType, setTargetStandardizationOrgType] = useState('공식 표준화');
    const checkBoxItems = ['공식 표준화', '사실 표준화', '기타 표준화', '미정 (멘토링 이후 결정)'];
    const { getPlanDetail } = useIseExpertActivitiesApi();

    // 파일 목록 조회
    const { data: fileList } = useGetCMSFileList({ 
        fileId: planDetail?.fileGrpSeq?.toString() || '' 
    });
    
    // 파일 다운로드
    const downloadMutation = useDownCMSFile();

    // 데이터 로드
    useEffect(() => {
        const fetchPlanDetail = async () => {
            if (!id) return;
            
            setIsLoading(true);
            try {
                const response = await getPlanDetail({ mtrgPlanSeq: id });
                setPlanDetail(response);
                
                // 표준화 기구 타입 설정 (cdNm 기반)
                if (response.cdNm) {
                    if (response.cdNm.includes('공식')) {
                        setTargetStandardizationOrgType('공식 표준화');
                    } else if (response.cdNm.includes('사실')) {
                        setTargetStandardizationOrgType('사실 표준화');
                    } else if (response.cdNm.includes('기타')) {
                        setTargetStandardizationOrgType('기타 표준화');
                    }
                }
            } catch (error) {
                console.error('계획 상세 조회 실패:', error);
                alert('데이터를 불러오는데 실패했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchPlanDetail();
    }, [id]);

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!planDetail) {
                return '멘토링 계획 관리';
            }
            const mentor = planDetail.mtorNm ? `_${planDetail.mtorNm}` : '';
            return `멘토링계획${mentor}`;
        },
    });

    if (isLoading) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <p className="text-[#6D7882]">데이터를 불러오는 중...</p>
            </div>
        );
    }

    if (!planDetail) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <p className="text-[#6D7882]">데이터를 찾을 수 없습니다.</p>
            </div>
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

    const SubFormField = ({ label, value, isFullWidth = true }: { label: string; value: string; isFullWidth?: boolean }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-center text-[15px] text-[#052561]" isFullWidth={isFullWidth}>
                <p className="whitespace-pre-line text-left text-[#1E2124]">{value || '-'}</p>
            </FormField>
        );
    };

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>멘토링 계획 관리</Title>

                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="명장급 전문가 인적사항" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="성명" value={planDetail.mtorNm} />
                        <SubFormField label="소속" value={planDetail.mtorUnit} isFullWidth={false} />
                        <SubFormField label="직위" value={planDetail.mtorPstn} isFullWidth={false} />
                        <SubFormField label="연락처" value={'-'} isFullWidth={false} />
                        <SubFormField label="이메일" value={'-'} isFullWidth={false} />
                    </div>
                </div>
                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘티 인적사항" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="성명" value={planDetail.mtiNm} />
                        <SubFormField label="소속" value={planDetail.mtiUnit} isFullWidth={false} />
                        <SubFormField label="직위" value={planDetail.mtiPstn} isFullWidth={false} />
                        <SubFormField label="연락처" value={'-'} isFullWidth={false} />
                        <SubFormField label="이메일" value={'-'} isFullWidth={false} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 분야" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="대분야" value={planDetail.cdNm || '-'} />
                        <SubFormField label="세부분야" value={planDetail.mtrgDetArea} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="표준화 기구" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="표준화 기구" value={planDetail.stndOrg} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 레벨" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="멘토링 레벨" value={planDetail.mtrglv} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="목표 결과물" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="목표 결과물" value={planDetail.tgtRelt} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="목표 기간" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField 
                            label="목표 기간" 
                            value={`${new Date(planDetail.tgtPerdDd1).toLocaleDateString('ko-KR')} ~ ${new Date(planDetail.tgtPerdDd2).toLocaleDateString('ko-KR')}`} 
                        />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="실행 계획" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="실행 계획" value={planDetail.playPlan} />
                    </div>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="목표 표준화 기구">
                        <div className="flex *:w-[180px]">
                            {checkBoxItems.map((item) => (
                                <CheckBox 
                                    key={item} 
                                    id={item} 
                                    content={item} 
                                    isSelected={targetStandardizationOrgType === item} 
                                    onChange={() => setTargetStandardizationOrgType(item)}
                                    disabled 
                                />
                            ))}
                        </div>
                    </FormField>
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
                </div>
            </section>
            </div>

            <BottomSection onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default MentoringPlanDetail;
