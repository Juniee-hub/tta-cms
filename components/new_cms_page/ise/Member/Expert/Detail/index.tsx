'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox/index';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import NewCmsIconToggleActive from '@/components/icon/new_cms/icon-toggleActive';
import NewCmsIconToggleDefault from '@/components/icon/new_cms/icon-toggleDefault';
import BottomSection from '@/components/new_cms_page/ise/Member/Expert/Detail/BottomSection';
import { useGetCMSExpertDetail } from '../../hooks/useMemberQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

const ExpertManagementDetail = () => {
    const pathname = usePathname();
    const expertId = pathname?.split('/').slice(-1)[0] || '';
    const expSeq = parseInt(expertId, 10);

    // 전문가 상세 조회
    const { data: expertDetail, isLoading } = useGetCMSExpertDetail({ expSeq });
    const ictAffilationType = ['중소·중견기업', '대기업', '연구기관', '학교', '기타'];
    const ictCategory = ['이동통신', '네트워크', '방송', '전파위성', '기반SW 컴퓨팅', '융합 SW', '디지털콘텐츠', '정보보호', '스마트서비스', '창조융합'];
    const [isTranslations, setIsTranslations] = useState({
        account: false,
        dormant: false,
        loginRestriction: false,
    });
    const [radioItems, setRadioItems] = useState({
        ictAffilationType: '',
        ictCategory: '',
    });

    const handleTranslation = (key: string) => {
        setIsTranslations({ ...isTranslations, [key]: !isTranslations[key] });
    };

    useEffect(() => {
        if (expertDetail) {
            // 전문가 상세 데이터로 폼 초기화
            // 실제 API 응답 구조에 맞게 조정 필요
        }
    }, [expertDetail]);

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!expertDetail?.nm) {
                return '전문가 관리 상세';
            }
            return `전문가관리_${expertDetail.nm}`;
        },
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-10">
                <p>로딩 중...</p>
            </div>
        );
    }

    if (!expertDetail) {
        return (
            <div className="flex items-center justify-center py-10">
                <p>전문가 정보를 찾을 수 없습니다.</p>
            </div>
        );
    }

    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>전문가 관리 상세</Title>
                <div className="my-[10px] ml-6 flex gap-6 text-[15px] font-medium *:flex *:items-center *:gap-2">
                    <div>
                        <span>계정 상태</span>
                        <button onClick={() => handleTranslation('account')}>{isTranslations.account ? <NewCmsIconToggleActive /> : <NewCmsIconToggleDefault />}</button>
                    </div>
                    <div className="h-5 w-[1px] bg-[#D9D9D9]" />
                    <div>
                        <span>장기 미접속 휴먼 상태</span>
                        <button onClick={() => handleTranslation('dormant')}>{isTranslations.dormant ? <NewCmsIconToggleActive /> : <NewCmsIconToggleDefault />}</button>
                    </div>
                    <div className="h-5 w-[1px] bg-[#D9D9D9]" />
                    <div>
                        <span>로그인 제한(잠김 상태)</span>
                        <button onClick={() => handleTranslation('loginRestriction')}>{isTranslations.loginRestriction ? <NewCmsIconToggleActive /> : <NewCmsIconToggleDefault />}</button>
                    </div>
                </div>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="User ID" isFullWidth={false}>
                        {expertDetail.userId || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="홈페이지" isFullWidth={false}>
                        -
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE]" label="이름" isFullWidth={false}>
                        {expertDetail.nm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="직위" isFullWidth={false}>
                        {expertDetail.pstn || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="이메일 주소" isFullWidth={false}>
                        {expertDetail.eml || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="자본금" isFullWidth={false}>
                        <div className="flex w-full justify-end">
                            -
                        </div>
                    </FormField>
                </div>
            </section>

            <section className="mt-8">
                <Title>ICT 국제표준화 전문가 신청서</Title>
                <li className="ml-5 mt-5 text-lg font-semibold">인적사항</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명" isFullWidth={false}>
                        {expertDetail.nm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속" isFullWidth={false}>
                        {expertDetail.unit || '-'}
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위" isFullWidth={false}>
                        {expertDetail.pstn || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직급" isFullWidth={false}>
                        {expertDetail.rank || '-'}
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속기관 구분">
                        <RadioBox
                            name="ictAffilationType"
                            datas={ictAffilationType}
                            checkedValue={expertDetail.unitOrgCd || radioItems.ictAffilationType}
                            onChange={(e) => setRadioItems({ ...radioItems, ictAffilationType: e.target.value })}
                            className="!gap-10"
                            isDisabled
                        />
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="연락처" isFullWidth={false}>
                        {expertDetail.telNum || expertDetail.cellNum || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="이메일" isFullWidth={false}>
                        {expertDetail.eml || '-'}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-lg font-semibold">지원분야</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label={`세부활동분야 \n (주요활동 한가지만 선택)`} className="whitespace-pre-line">
                        <RadioBox
                            name="ictCategory"
                            datas={ictCategory}
                            checkedValue={expertDetail.detActArea || radioItems.ictCategory || ''}
                            onChange={(e) => setRadioItems({ ...radioItems, ictCategory: e.target.value })}
                            className="grid grid-cols-5 gap-3"
                            isDisabled
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="활동표준화기구">
                        {expertDetail.actStndOrg || '-'}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                </div>
            </section>
            </div>

            <BottomSection expertId={expertId} onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default ExpertManagementDetail;
