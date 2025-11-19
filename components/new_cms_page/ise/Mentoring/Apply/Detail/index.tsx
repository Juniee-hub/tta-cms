'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import BottomSection from './BottomSection';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import MentorModalContent from '@/components/new_cms_page/ise/Mentoring/Apply/Detail/MentorModalContent';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { useGetApplyDetail, useGetTargetStndOrgList } from '../../hooks';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import Image from 'next/image';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

const MentoringApplyDetail = () => {
    const params = useParams();
    const mtrgReqSeq = params?.id as string;

    const { data: detailData, isLoading } = useGetApplyDetail({ mtrgReqSeq });
    const { data: targetStndOrgList } = useGetTargetStndOrgList();

    // 파일 목록 조회
    const { data: fileList } = useGetCMSFileList({ 
        fileId: detailData?.fileGrpSeq?.toString() || '' 
    });
    
    // 파일 다운로드
    const downloadMutation = useDownCMSFile();

    const [searchMentorValue, setSearchMentorValue] = useState('');
    const [selectedMentor, setSelectedMentor] = useState('');
    const [isMentorModalOpen, setIsMentorModalOpen] = useState(false);

    // 편집 가능한 필드들
    const [editableFields, setEditableFields] = useState({
        actarea: '',
        detArea: '',
        orgNm: '',
        wish1: '',
        wish2: '',
        mtrglv: '',
    });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detailData?.nm) {
                return '멘토링 신청 관리';
            }
            return `멘토링신청_${detailData.nm}`;
        },
    });

    if (isLoading) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <p>로딩 중...</p>
            </div>
        );
    }

    if (!detailData) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <p>데이터를 찾을 수 없습니다.</p>
            </div>
        );
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ko-KR');
    };

    const SubFormField = ({ label, value, isFullWidth = true }: { label: string; value: string; isFullWidth?: boolean }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-center text-[15px] text-[#052561]" isFullWidth={isFullWidth}>
                <p className="whitespace-pre-line text-left text-[#1E2124]">{value}</p>
            </FormField>
        );
    };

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
            <div ref={contentRef}>
            <section>
                <Title>멘토링 신청 관리</Title>

                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormField label="지정 멘토">
                        <Input 
                            name="searchValue" 
                            placeholder="멘토 검색" 
                            className="mr-[10px] w-[520px]" 
                            value={selectedMentor || searchMentorValue} 
                            onChange={(e) => setSearchMentorValue(e.target.value)}
                            disabled
                        />
                        <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={() => setIsMentorModalOpen(true)}>
                            검색
                        </Button>
                    </FormField>
                </div>

                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 신청자 인적사항" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="성명" value={detailData.nm} isFullWidth={false} />
                        <SubFormField label="생년월일" value={formatDate(detailData.birtDd)} isFullWidth={false} />
                        <SubFormField label="소속" value={detailData.unit} isFullWidth={false} />
                        <SubFormField label="직위" value={detailData.pstn} isFullWidth={false} />
                        <SubFormField 
                            label="주소" 
                            value={`우편번호: ${detailData.postNum}\n주소: ${detailData.addr1}\n상세주소: ${detailData.addr2}`} 
                        />
                        <SubFormField label="연락처" value={detailData.cellNum} isFullWidth={false} />
                        <SubFormField label="이메일" value={detailData.eml} isFullWidth={false} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 분야" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="대분류" value={detailData.actarea} />
                        <SubFormField label="세부분야" value={detailData.detArea} />
                        <SubFormField label="목표 표준화 기구" value={detailData.orgNm} />
                        <SubFormField label="1지망" value={detailData.wish1} isFullWidth={false} />
                        <SubFormField label="2지망" value={detailData.wish2} isFullWidth={false} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 신청 내용" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="멘토링 구분" value={detailData.mtrglv} />
                    </div>
                </div>
            </section>

            <section className="mt-5">
                <h3 className="text-lg font-semibold">멘토링 신청 내용 (편집가능)</h3>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="대분류">
                        <Dropdown
                            label="대분류 선택"
                            width="w-full"
                            items={['이동통신', '정보보호', 'AI', '기타']}
                            currentValue={editableFields.actarea || detailData.actarea}
                            onChangeValue={(value) => setEditableFields((prev) => ({ ...prev, actarea: value }))}
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="소분류">
                        <Dropdown
                            label="소분류 선택"
                            width="w-full"
                            items={['이동통신']}
                            currentValue={editableFields.detArea || detailData.detArea}
                            onChangeValue={(value) => setEditableFields((prev) => ({ ...prev, detArea: value }))}
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="목표 표준화 기구">
                        <Dropdown
                            label="목표 표준화 기구 선택"
                            width="w-full"
                            items={targetStndOrgList?.map((org) => org.orgNm) || []}
                            currentValue={editableFields.orgNm || detailData.orgNm}
                            onChangeValue={(value) => setEditableFields((prev) => ({ ...prev, orgNm: value }))}
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="1지망" isFullWidth={false}>
                        <Input
                            name="wish1"
                            value={editableFields.wish1 || detailData.wish1}
                            onChange={(e) => setEditableFields((prev) => ({ ...prev, wish1: e.target.value }))}
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="2지망" isFullWidth={false}>
                        <Input
                            name="wish2"
                            value={editableFields.wish2 || detailData.wish2}
                            onChange={(e) => setEditableFields((prev) => ({ ...prev, wish2: e.target.value }))}
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="구분">
                        <Dropdown
                            label="멘토링 구분 선택"
                            width="w-full"
                            items={['Level1 회의 참가 준비', 'Level2 기여문서 작성', 'Level3 에디터 생성']}
                            currentValue={editableFields.mtrglv || detailData.mtrglv}
                            onChangeValue={(value) => setEditableFields((prev) => ({ ...prev, mtrglv: value }))}
                        />
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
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

            <BottomSection mtrgReqSeq={mtrgReqSeq} onPdf={handlePrint} isPdfLoading={isProcessing} />
            <ModalLayout title="지정 멘토 검색" width="w-[1228px]" isOpen={isMentorModalOpen} onClose={() => setIsMentorModalOpen(false)}>
                <MentorModalContent onClose={() => setIsMentorModalOpen(false)} setSearchMentorValue={setSelectedMentor} />
            </ModalLayout>
        </>
    );
};

export default MentoringApplyDetail;
