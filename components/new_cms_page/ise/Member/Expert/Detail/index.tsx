'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import NewCmsIconToggleActive from '@/components/icon/new_cms/icon-toggleActive';
import NewCmsIconToggleDefault from '@/components/icon/new_cms/icon-toggleDefault';
import BottomSection from '@/components/new_cms_page/ise/Member/Expert/Detail/BottomSection';

const mockData = {
    default: {
        userId: 'YYYY-MM-DD',
        homepage: 'url',
        name: '이름',
        position: '직위',
        email: '이메일 주소',
        capital: '0',
    },
    ict: {
        name: '김다은',
        affiliation: '퓨처플랫폼',
        position: '직위',
        positionType: '직급',
        category: '중소·중견기업',
        phone: '010-1234-5678',
        email: 'tta@co.kr',
    },

    ict_category: {
        type: '이동통신',
        name: 'txt',
    },
};

const ExpertManagementDetail = () => {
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

    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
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
                        {mockData.default.userId}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="홈페이지" isFullWidth={false}>
                        {mockData.default.homepage}
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE]" label="이름" isFullWidth={false}>
                        {mockData.default.name}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="직위" isFullWidth={false}>
                        {mockData.default.position}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="이메일 주소" isFullWidth={false}>
                        {mockData.default.email}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="자본금" isFullWidth={false}>
                        <div className="flex w-full justify-end">
                            {Number(mockData.default.capital).toLocaleString()}
                            <p className="ml-2 font-semibold text-[#052561]">백만원</p>
                        </div>
                    </FormField>
                </div>
            </section>

            <section className="mt-8">
                <Title>ICT 국제표준화 전문가 신청서</Title>
                <li className="ml-5 mt-5 text-lg font-semibold">인적사항</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명" isFullWidth={false}>
                        {mockData.ict.name}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속" isFullWidth={false}>
                        {mockData.ict.affiliation}
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위" isFullWidth={false}>
                        {mockData.ict.position}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직급" isFullWidth={false}>
                        {mockData.ict.positionType}
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속기관 구분">
                        <RadioBox
                            name="ictAffilationType"
                            datas={ictAffilationType}
                            checkedValue={radioItems.ictAffilationType || mockData.ict.category}
                            onChange={(e) => setRadioItems({ ...radioItems, ictAffilationType: e.target.value })}
                            className="!gap-10"
                        />
                    </FormField>

                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="연락처" isFullWidth={false}>
                        {mockData.ict.phone}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="이메일" isFullWidth={false}>
                        {mockData.ict.email}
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
                            checkedValue={radioItems.ictCategory || mockData.ict_category.type}
                            onChange={(e) => setRadioItems({ ...radioItems, ictCategory: e.target.value })}
                            className="grid grid-cols-5 gap-3"
                        />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="활동표준화기구">
                        {mockData.ict_category.name}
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

            <BottomSection />
        </>
    );
};

export default ExpertManagementDetail;
