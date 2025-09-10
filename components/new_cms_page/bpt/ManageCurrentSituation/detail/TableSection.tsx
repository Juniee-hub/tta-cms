'use client';

import Modal from '@/components/new_cms/bpt/modal';
import CertificateModal from '@/components/new_cms/bpt/modal/CertificateModal';
import HistoryModal from '@/components/new_cms/bpt/modal/HistoryModal';
import MemberModal from '@/components/new_cms/bpt/modal/MemberModal';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import BlueLabel from '@/components/new_cms/common/form/BlueLabel';
import Button from '@/components/new_cms/common/form/Button';
import Label from '@/components/new_cms/common/form/Label';
import { changeGradeShareNumber } from '@/components/new_cms_page/bpt/ManageQualificationMemberCompanyManagement/TableSection';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// Ant Design
import { Checkbox, DatePicker, Input, message, Select, Upload } from 'antd';
import locale from 'antd/es/date-picker/locale/ko_KR';
import 'dayjs/locale/ko';
import type { UploadFile } from 'antd/es/upload/interface';
import dayjs, { Dayjs } from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { useDaumPostcodePopup } from 'react-daum-postcode';
import { Controller, useForm } from 'react-hook-form';

const { TextArea } = Input;

// === RHF Form 타입 ===
type FormValues = {
    // 회사 정보
    companyNameKo: string;
    companyNameEn: string;
    businessNumber: string;
    corporateNumber: string;
    phoneNumber: string;
    website: string;
    representativeName: string;
    position: string;

    // 주소
    postalCode: string;
    addressKorean: string;
    addressEnglish: string;

    // 설립/재무
    establishDate: Dayjs | null;
    capital: string;
    salesTwoYearsAgo: string;
    thisYearBudget: string;
    employees: string;

    // 가입동기(불리언)
    motives: {
        CONSULTING_SUPPORT_MENTORING: boolean;
        GOVERNMENT_PROJECT: boolean;
        COMMITTEE_ISSUE_PARTICIPATION: boolean;
        STANDARD_PROPOSAL: boolean;
        THREEGPP_ONEM2M_PARTICIPATION: boolean;
        CERTIFICATION_BENEFIT: boolean;
        REFERRAL: boolean;
        STANDARDIZATION_TRENDS: boolean;
        PATENT_RELATED: boolean;
        LEADERSHIP_ROLE: boolean;
        ETC?: boolean;
        OTHER: boolean;
        etcText: string;
    };

    // 주요사업
    mainBusiness: string;
    interests: string;
    mainProducts: string;

    // 사업참가구분/업체유형/업태구분(비고)
    businessParticipationClassification: string; // 정회원/준회원/협력회원
    companyType: string; // 통신사업자/일반업체/...
    businessStatusClassification: string; // 업태구분

    // 총회 위원
    memberGeneralAssemblyInformationCommunicationStandardsCate: string;
    memberGeneralAssemblyInformationCommunicationStandardsName: string;
    memberDept: string;
    memberPosition: string;
    memberTel: string;
    memberEmail: string;
    memberFax: string;

    // 연락실무자
    liaisonPractitioner: string;
    liaisonDept: string;
    liaisonPosition: string;
    liaisonTel: string;
    liaisonEmail: string;
    liaisonFax: string;

    // 세금계산서 발행정보
    taxName: string;
    taxTel: string;
    taxEmail: string;
    taxBizRegFileList: UploadFile[]; // antd Upload는 fileList 기반
    taxBizType: string;
    taxBizItem: string;

    // 업체 배정 부담금
    shortName: string;
    bizCategory: string;
    contributionAmount: string;
    donationAmount: string;
    paidAmount: string;
    accountCount: string;

    // 비고
    note: string;

    // 국제협력프로그램(체크박스 그룹)
    intlPrograms1: string; // "미참가", "oneM2M", "3GPP"
    intlPrograms2: string[];
};

// === Select 옵션 ===
export const OPT_PARTICIPATION = [
    { value: '', label: '선택' },
    { value: 'FULL_MEMBER', label: '정회원' },
    { value: 'ASSOCIATE_MEMBER ', label: '준회원' },
    { value: 'AFFILIATE_MEMBER', label: '협력회원' },
];

const OPT_COMPANY_TYPE = [
    { value: '', label: '선택' },
    { value: 'TELECOMMUNICATION', label: '통신사업자' },
    { value: 'GENERAL_COMPANY', label: '일반업체' },
    { value: 'ASSOCIATION', label: '협회 및 조합' },
    { value: 'RESEARCH_INSTITUTE', label: '연구소' },
    { value: 'UNIVERSITY', label: '대학' },
    { value: 'GOVERNMENT_AGENCY', label: '정부 공공기관' },
    { value: 'BROADCASTING_COMPANY', label: '방송사' },
    { value: 'ETC', label: '기타' },
];

// 업태구분(비고) 예시 — 기존과 동일하게 구성(필요시 수정)
const OPT_BIZ_STATUS = [
    { value: '', label: '선택' },
    { value: 'FULL_MEMBER', label: '정회원' },
    { value: 'ASSOCIATE_MEMBER ', label: '준회원' },
    { value: 'AFFILIATE_MEMBER', label: '협력회원' },
];

const CONVERT_MOTIVATION_TO_ENG = {
    통신사업자: 'TELECOMMUNICATION',
    일반업체: 'GENERAL_COMPANY',
    '협회/단체': 'ASSOCIATION',
    연구소: 'RESEARCH_INSTITUTE',
    대학: 'UNIVERSITY',
    '정부 공공기관': 'GOVERNMENT_AGENCY',
    방송사: 'BROADCASTING_COMPANY',
    기타: 'OTHER',
};

const CONVERT_IntlProgram_TO_ENG = {
    미참가: 'NON_PARTICIPANT',
    oneM2M: 'ONEM2M',
    '3GPP': 'THREE_GPP',
};

export default function ParticipantForm() {
    const router = useRouter();

    dayjs.locale('ko');
    const {
        control,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm<FormValues>({
        defaultValues: {
            companyNameKo: '',
            companyNameEn: '',
            businessNumber: '',
            corporateNumber: '',
            phoneNumber: '',
            website: '',
            representativeName: '',
            position: '',

            postalCode: '',
            addressKorean: '',
            addressEnglish: '',

            establishDate: null,
            capital: '',
            salesTwoYearsAgo: '',
            thisYearBudget: '',
            employees: '',

            motives: {
                CONSULTING_SUPPORT_MENTORING: false,
                GOVERNMENT_PROJECT: false,
                COMMITTEE_ISSUE_PARTICIPATION: false,
                STANDARD_PROPOSAL: false,
                THREEGPP_ONEM2M_PARTICIPATION: false,
                CERTIFICATION_BENEFIT: false,
                REFERRAL: false,
                STANDARDIZATION_TRENDS: false,
                PATENT_RELATED: false,
                LEADERSHIP_ROLE: false,
                ETC: false,
                etcText: '',
            },

            mainBusiness: '',
            interests: '',
            mainProducts: '',

            businessParticipationClassification: '',
            companyType: '',
            businessStatusClassification: '',

            memberGeneralAssemblyInformationCommunicationStandardsCate: '',
            memberGeneralAssemblyInformationCommunicationStandardsName: '',
            memberDept: '',
            memberPosition: '',
            memberTel: '',
            memberEmail: '',
            memberFax: '',

            liaisonPractitioner: '',
            liaisonDept: '',
            liaisonPosition: '',
            liaisonTel: '',
            liaisonEmail: '',
            liaisonFax: '',

            taxName: '',
            taxTel: '',
            taxEmail: '',
            taxBizRegFileList: [], // Upload용
            taxBizType: '',
            taxBizItem: '',

            shortName: '',
            bizCategory: '',
            contributionAmount: '',
            donationAmount: '',
            paidAmount: '',
            accountCount: '',

            note: '',

            intlPrograms1: '',
            intlPrograms2: [],
        },
    });
    const usePath = usePathname();
    const participantId = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();
    const [messageApi, contextHolder] = message.useMessage();
    // 모달/기타 상태
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
    const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
    const [isLiaisonPractitionerModalOpen, setIsLiaisonPractitionerModalOpen] = useState(false);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [historyCurrentPage, setHistoryCurrentPage] = useState(1);
    const [memberCurrentPage, setMemberCurrentPage] = useState(1);
    const [liaisonPractitionerCurrentPage, setLiaisonPractitionerCurrentPage] = useState(1);

    // 우편번호 검색
    const postCodeOpen = useDaumPostcodePopup();
    const onSearchPostalCode = () => postCodeOpen({ onComplete: handlePostCodeComplete });

    const handlePostCodeComplete = (data: any) => {
        let fullAddress = data.address;
        let extraAddress = '';

        if (data.addressType === 'R') {
            if (data.bname !== '') extraAddress += data.bname;
            if (data.buildingName !== '') extraAddress += extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName;
            fullAddress += extraAddress !== '' ? ` (${extraAddress})` : '';
        }
        setValue('postalCode', data.zonecode);
        setValue('addressKorean', fullAddress);
        // 필요 시 영문 주소 변환 로직 추가
        // setValue('addressEnglish', convertToEnglishAddress(fullAddress));
    };

    const dataFetchEnable = !!participantId && !isNaN(Number(participantId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participation', 'detail', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    const { data: feeData } = useQuery({
        queryKey: ['participation-status', 'fee', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/part_fee/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    const modalInfoData = useMemo(() => {
        if (!rawData) return [];
        return [
            { title: 'No', content: rawData.id },
            { title: '회사(단체)명', content: rawData.korName },
            { title: '주소', content: rawData.addrKor },
            { title: '대표자명', content: rawData.contactName },
            { title: '사업 참가일', content: dayjs(rawData.approveDate).format('YYYY-MM-DD') },
            { title: '기간', content: `${dayjs(rawData.approveDate).format('YYYY-MM-DD')} ~ ${dayjs(rawData.approveDate).format('YYYY-12-31')}` },
            { title: '사업참가구분', content: rawData.participationType },
            { title: '분담등급', content: `${changeGradeShareNumber(feeData?.contributionAmount) >= 1 ? changeGradeShareNumber(feeData?.contributionAmount) + '등급' : '등급없음'}` },
        ];
    }, [rawData, feeData]);

    useEffect(() => {
        if (!rawData) return;

        // Convert join motivations array to boolean object
        const motivesObject = {
            CONSULTING_SUPPORT_MENTORING: false,
            GOVERNMENT_PROJECT: false,
            COMMITTEE_ISSUE_PARTICIPATION: false,
            STANDARD_PROPOSAL: false,
            THREEGPP_ONEM2M_PARTICIPATION: false,
            CERTIFICATION_BENEFIT: false,
            REFERRAL: false,
            STANDARDIZATION_TRENDS: false,
            PATENT_RELATED: false,
            LEADERSHIP_ROLE: false,
            OTHER: false,
            etcText: rawData.joinMotivationDetail || '',
        };

        if (rawData.joinMotivations) {
            rawData.joinMotivations.forEach((key: string) => {
                motivesObject[CONVERT_MOTIVATION_TO_ENG[key]] = true;
            });
        }

        reset({
            companyNameKo: rawData.korName || '',
            companyNameEn: rawData.engName || '',
            businessNumber: rawData.companyNo || '',
            corporateNumber: rawData.corporateNo || '',
            phoneNumber: rawData.telNo || '',
            website: rawData.homepage || '',
            representativeName: rawData.repName || '',
            position: rawData.repPosition || '',
            postalCode: rawData.zipCode || '',
            addressKorean: rawData.addrKor || '',
            addressEnglish: rawData.addrEng || '',
            establishDate: rawData.establishedDate ? dayjs(rawData.establishedDate) : null,
            capital: rawData.capital || '',
            salesTwoYearsAgo: rawData.salesPrev || '',
            thisYearBudget: rawData.budgetCur || '',
            employees: rawData.empCount || '',
            motives: motivesObject,
            mainBusiness: rawData.mainBusiness || '',
            interests: rawData.interestField || '',
            mainProducts: rawData.mainProduct || '',
            businessParticipationClassification: rawData.participationType || '',
            companyType: rawData.bizType || '',
            businessStatusClassification: rawData.bizTypeFee || '',
            memberGeneralAssemblyInformationCommunicationStandardsName: rawData.committeeMemberName || '',
            memberDept: rawData.committeeMemberDept || '',
            memberPosition: rawData.committeeMemberPosition || '',
            memberTel: rawData.committeeMemberTel || '',
            memberEmail: rawData.committeeMemberEmail || '',
            liaisonPractitioner: rawData.contactName || '',
            liaisonDept: rawData.contactDept || '',
            liaisonPosition: rawData.contactPosition || '',
            liaisonTel: rawData.contactTel || '',
            liaisonEmail: rawData.contactEmail || '',
            taxName: rawData.taxManagerName || '',
            taxTel: rawData.taxManagerTel || '',
            taxEmail: rawData.taxManagerEmail || '',
            taxBizRegFileList: rawData.taxBizRegFileList || [],
            shortName: rawData.companyShortName || '',
            bizCategory: rawData.committeeCode || '',
            contributionAmount: rawData.contributionAmount || '',
            donationAmount: rawData.contributedAmount || '',
            paidAmount: rawData.paidAmount || '',
            accountCount: rawData.numberOfShares || '',
            note: rawData.note || '',
            intlPrograms1: CONVERT_IntlProgram_TO_ENG[rawData.intlCoopProgram] || '',
            intlPrograms2: [],
        });
    }, [rawData, reset]);

    const handleRowSelect = (id: string) => setSelectedRows((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));

    // 제출
    const onValid = async (values: FormValues) => {
        // 파일 전송 시: values.taxBizRegFileList[0]?.originFileObj 사용
        // 날짜 전송 시: values.establishDate?.format('YYYY-MM-DD') 등 변환

        const bizType = OPT_COMPANY_TYPE.find((option) => option.label === values.companyType)?.value ?? '';
        const bizTypeFee = OPT_COMPANY_TYPE.find((option) => option.label === values.businessStatusClassification)?.value ?? '';

        const participationType = OPT_BIZ_STATUS.find((option) => option.label === values.businessParticipationClassification)?.value ?? '';

        const submitData = {
            // ...values,
            korName: values.companyNameKo,
            engName: values.companyNameEn,
            companyNo: values.businessNumber,

            bizType: bizType,
            zipCode: values.postalCode,
            addrKor: values.addressKorean,
            addrEng: values.addressEnglish,
            telNo: values.phoneNumber,
            homepage: values.website,
            repName: values.representativeName,
            repPosition: values.position,
            establishedDate: dayjs(values.establishDate).format('YYYY-MM-DD'),
            capital: values.capital,
            salesPrev: values.salesTwoYearsAgo,
            budgetCur: values.thisYearBudget,

            //Check: 에러가능성있음
            joinMotivations: Object.entries(values.motives)
                .filter(([key, value]) => value === true && key !== 'etcText')
                .map(([key]) => key),
            joinMotivationDetail: values.motives.etcText,
            empCount: values.employees,
            updatePw: '',
            participationType: values.businessParticipationClassification,
            committeeCode: values.bizCategory,

            intlCoopProgram: values.intlPrograms1,

            mainBusiness: values.mainBusiness,
            interestField: values.interests,
            mainProduct: values.mainProducts,

            committeeMemberName: values.memberGeneralAssemblyInformationCommunicationStandardsName,
            committeeMemberDept: values.memberDept,
            committeeMemberPosition: values.memberPosition,
            committeeMemberTel: values.memberTel,
            committeeMemberEmail: values.memberEmail,

            contactName: values.liaisonPractitioner,
            contactDept: values.liaisonDept,
            contactPosition: values.liaisonPosition,
            contactTel: values.liaisonTel,
            contactEmail: values.liaisonEmail,

            taxManagerName: values.taxName,
            taxManagerTel: values.taxTel,
            taxManagerEmail: values.taxEmail,

            companyShortName: values.shortName,
            bizTypeFee: values.businessStatusClassification,
            contributionAmount: values.contributionAmount,
            contributedAmount: values.donationAmount,
            paidAmount: values.paidAmount,
            numberOfShares: values.accountCount,
        };

        // console.log('SUBMIT:', values);
        // console.log('submitData:', submitData);

        const formData = new FormData();
        if (values.taxBizRegFileList[0]?.originFileObj) {
            //@ts-ignore
            formData.append('bizLic', values.taxBizRegFileList[0]?.originFileObj);
        }
        formData.append('id', participantId);
        // @ts-ignore
        formData.append('privacyConsent', true);
        formData.append('updatePw', 'tmpPw');
        formData.append('korName', values.companyNameKo);
        formData.append('engName', values.companyNameEn);
        formData.append('companyNo', values.businessNumber);
        formData.append('bizType', bizType ?? '');
        formData.append('zipCode', values.postalCode);
        formData.append('addrKor', values.addressKorean);
        formData.append('addrEng', values.addressEnglish);
        formData.append('telNo', values.phoneNumber);
        formData.append('homepage', values.website);
        formData.append('repName', values.representativeName);
        formData.append('repPosition', values.position);
        formData.append('establishedDate', dayjs(values.establishDate).format('YYYY-MM-DD'));
        formData.append('capital', values.capital);
        formData.append('salesPrev', values.salesTwoYearsAgo);
        formData.append('budgetCur', values.thisYearBudget);
        formData.append('empCount', values.employees);
        formData.append('updatePw', '');
        formData.append('participationType', participationType);
        formData.append('committeeCode', values.bizCategory);
        Object.entries(values.motives)
            .filter(([key, value]) => value === true && key !== 'etcText')
            .map(([key]) => key)
            .forEach((motivation) => {
                formData.append('joinMotivations', motivation);
            });
        formData.append('joinMotivationDetail', values.motives.etcText);
        formData.append('intlCoopProgram', values.intlPrograms1);
        formData.append('mainBusiness', values.mainBusiness);
        formData.append('interestField', values.interests);
        formData.append('mainProduct', values.mainProducts);
        formData.append('committeeMemberName', values.memberGeneralAssemblyInformationCommunicationStandardsName);
        formData.append('committeeMemberDept', values.memberDept);
        formData.append('committeeMemberPosition', values.memberPosition);
        formData.append('committeeMemberTel', values.memberTel);
        formData.append('committeeMemberEmail', values.memberEmail);
        formData.append('contactName', values.liaisonPractitioner);
        formData.append('contactDept', values.liaisonDept);
        formData.append('contactPosition', values.liaisonPosition);
        formData.append('contactTel', values.liaisonTel);
        formData.append('contactEmail', values.liaisonEmail);
        formData.append('taxManagerName', values.taxName);
        formData.append('taxManagerTel', values.taxTel);
        formData.append('taxManagerEmail', values.taxEmail);
        formData.append('companyShortName', values.shortName);
        formData.append('bizTypeFee', bizTypeFee);
        formData.append('contributionAmount', values.contributionAmount);
        formData.append('contributedAmount', values.donationAmount);
        formData.append('paidAmount', values.paidAmount);
        formData.append('numberOfShares', values.accountCount);

        const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/${participantId}`;

        messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });

        try {
            await axios.post(
                apiUrl,
                // { ...submitData },
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            messageApi.open({
                type: 'success',
                content: '처리가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['participation']);
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '처리 중 오류가 발생했습니다.',
                key: 'msg',
                duration: 1,
            });
        }
    };

    return (
        <>
            <div className="mt-[21px] border-t border-[#1e2124]">
                {contextHolder}
                {/* 회사(단체명) */}
                <div className="grid grid-cols-[210px_1fr_1fr] border-b">
                    <TitleCell title="회사(단체명)" />
                    <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <div className="flex items-center gap-[10px] self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <Label text="한글" width="w-[52px] min-w-[52px]" />
                            <Controller name="companyNameKo" control={control} render={({ field }) => <Input placeholder="회사(단체)명" className="h-[44px]" {...field} />} />
                        </div>
                        <div className="flex items-center gap-[10px] self-stretch">
                            <Label text="영문" width="w-[52px] min-w-[52px]" />
                            <Controller name="companyNameEn" control={control} render={({ field }) => <Input placeholder="회사(단체)명" className="h-[44px]" {...field} />} />
                        </div>
                    </div>

                    <div>
                        <div className="grid grid-cols-[210px_1fr] border-b border-[#cdd1d0]">
                            <TitleCell title="사업자 번호" />
                            <div className="p-2.5 ">
                                <Controller name="businessNumber" control={control} render={({ field }) => <Input className="h-[44px]" placeholder="사업자번호" {...field} />} />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="법인번호" />
                            <div className="p-2.5 ">
                                <Controller name="corporateNumber" control={control} render={({ field }) => <Input className="h-[44px]" placeholder="법인번호" {...field} />} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 주소 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="주소" />
                    <div className="flex flex-col gap-2 p-2.5">
                        <div className="flex items-center gap-[10px]">
                            <Label text="우편번호" width="w-[52px] min-w-[52px]" />
                            <Controller name="postalCode" control={control} render={({ field }) => <Input className="h-[44px] w-[458px] max-w-[458px]" placeholder="00000" {...field} readOnly />} />
                            <Button text="우편번호 검색" color="text-[#fff]" bg="bg-[#052561]" width="w-[auto]" height="h-[40px]" onClick={onSearchPostalCode} />
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <Label text="(한글)" width="w-[52px] min-w-[52px]" />
                            <Controller name="addressKorean" control={control} render={({ field }) => <Input placeholder="한글 주소명" className="h-[44px] flex-1" {...field} />} />
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <Label text="(영문)" width="w-[52px] min-w-[52px]" />
                            <Controller name="addressEnglish" control={control} render={({ field }) => <Input placeholder="영문 주소명" className="h-[44px] flex-1" {...field} />} />
                        </div>
                    </div>
                </div>

                {/* 연락처 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="전화번호" />
                    <div className="p-2.5">
                        <Controller name="phoneNumber" control={control} render={({ field }) => <Input className="h-[44px]" placeholder="010-1111-1111" {...field} />} />
                    </div>
                    <TitleCell title="홈페이지" />
                    <div className="p-2.5">
                        <Controller name="website" control={control} render={({ field }) => <Input className="h-[44px]" placeholder="URL" {...field} />} />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="대표자명" />
                    <div className="p-2.5">
                        <Controller name="representativeName" control={control} render={({ field }) => <Input className="h-[44px]" placeholder="대표자명" {...field} />} />
                    </div>
                    <TitleCell title="직위" />
                    <div className="p-2.5">
                        <Controller name="position" control={control} render={({ field }) => <Input className="h-[44px]" placeholder="직위" {...field} />} />
                    </div>
                </div>

                {/* 등록/비용 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="설립년월일" />
                    <div className="p-2.5">
                        <Controller
                            name="establishDate"
                            control={control}
                            render={({ field }) => <DatePicker locale={locale} className="h-[44px] w-full" value={field.value} onChange={(v) => field.onChange(v)} placeholder="날짜 선택" />}
                        />
                    </div>
                    <TitleCell title="자본금" />
                    <div className="flex items-center p-2.5">
                        <Controller name="capital" control={control} render={({ field }) => <Input placeholder="0,000" className="h-[44px] flex-1" {...field} />} />
                        <span className="ml-2">백만원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연간매출액(전전년도)" />
                    <div className="flex items-center p-2.5">
                        <Controller name="salesTwoYearsAgo" control={control} render={({ field }) => <Input placeholder="0,000" className="flex-1" {...field} />} />
                        <span className="ml-2">백만원</span>
                    </div>
                    <TitleCell title="예산액(금년도)" />
                    <div className="flex items-center p-2.5">
                        <Controller name="thisYearBudget" control={control} render={({ field }) => <Input placeholder="0,000" className="h-[44px] flex-1" {...field} />} />
                        <span className="ml-2">백만원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="종업원수" />
                    <div className="p-2.5">
                        <Controller name="employees" control={control} render={({ field }) => <Input placeholder="000" className="h-[44px] min-w-[520px] max-w-[520px] flex-1" {...field} />} />
                    </div>
                </div>

                {/* 가입동기 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title={`가입동기\n(표준화 활동계획)`} />
                    <div className="flex grow flex-col justify-center gap-6 border-solid border-[#cdd1d0] bg-white px-2.5 py-5">
                        <div className="flex items-center gap-9">
                            <Controller
                                name="motives.CONSULTING_SUPPORT_MENTORING"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        표준화자문/구현지원/멘토링
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.GOVERNMENT_PROJECT"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        정부사업 프로젝트
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.COMMITTEE_ISSUE_PARTICIPATION"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        위원회이슈 수동참여
                                    </Checkbox>
                                )}
                            />
                        </div>

                        <div className="flex items-center gap-9">
                            <Controller
                                name="motives.STANDARD_PROPOSAL"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        당사 개발 표준제안(에디터)/포럼표준
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.THREEGPP_ONEM2M_PARTICIPATION"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        3GPP/oneM2M 참여
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.CERTIFICATION_BENEFIT"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        시험인증 혜택
                                    </Checkbox>
                                )}
                            />
                        </div>

                        <div className="flex items-center gap-9">
                            <Controller
                                name="motives.REFERRAL"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        지인 소개
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.STANDARDIZATION_TRENDS"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        표준화 동향 파악
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.PATENT_RELATED"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        특허 관련
                                    </Checkbox>
                                )}
                            />
                            <Controller
                                name="motives.LEADERSHIP_ROLE"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        의장단 역할/포럼 사무국 간사역할 수행
                                    </Checkbox>
                                )}
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <Controller
                                name="motives.OTHER"
                                control={control}
                                render={({ field }) => (
                                    <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)}>
                                        기타
                                    </Checkbox>
                                )}
                            />
                            <Controller name="motives.etcText" control={control} render={({ field }) => <Input placeholder="기타 내용" className="h-[44px] max-w-[510px]" {...field} />} />
                        </div>
                    </div>
                </div>

                {/* 주요사업 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="주종사업" />
                    <div className="w-[100%] flex-1 p-2.5">
                        <Controller name="mainBusiness" control={control} render={({ field }) => <Input placeholder="주종사업" className="h-[44px] w-full" {...field} />} />
                    </div>
                    <TitleCell title="관심PG 및 관심분야" />
                    <div className="w-[100%] flex-1 p-2.5">
                        <Controller name="interests" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px] w-full" {...field} />} />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="주요제품" />
                    <div className="w-[100%] flex-1 p-2.5">
                        <Controller name="mainProducts" control={control} render={({ field }) => <Input placeholder="000" className="h-[44px] min-w-[520px] max-w-[520px]" {...field} />} />
                    </div>
                </div>

                {/* 사업참가구분 / 국제협력프로그램 / 업체유형(비고) */}
                <div className="grid grid-cols-[1fr_1fr] border-b">
                    <div className="flex flex-col">
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="사업참가구분" />
                            <div className="grid h-[64px] grid-cols-[1fr] p-2.5">
                                <Controller
                                    name="businessParticipationClassification"
                                    control={control}
                                    render={({ field }) => <Select className="h-[44px]" placeholder="선택" options={OPT_PARTICIPATION} value={field.value} onChange={field.onChange} />}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="국제협력프로그램" />
                            <div className="flex items-center gap-2.5 p-2.5">
                                <Controller
                                    name="intlPrograms1"
                                    control={control}
                                    render={({ field }) => (
                                        <Checkbox.Group
                                            options={[
                                                { label: '미참가', value: 'NON_PARTICIPANT' },
                                                { label: 'oneM2M', value: 'ONEM2M' },
                                                { label: '3GPP', value: 'THREE_GPP' },
                                            ]}
                                            //@ts-ignore
                                            value={field.value}
                                            onChange={field.onChange}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-[210px_1fr] ">
                        <TitleCell title={`업체유형\n(비고)`} />
                        <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                            <div className="grid h-[54px] w-full grid-cols-[1fr] flex-col gap-2.5 self-stretch border-b border-[#cdd1d0] pb-2.5">
                                <Controller
                                    name="companyType"
                                    control={control}
                                    render={({ field }) => <Select className="h-[44px]" placeholder="선택" options={OPT_COMPANY_TYPE} value={field.value} onChange={field.onChange} />}
                                />
                            </div>
                            <Controller name="bizCategory" control={control} render={({ field }) => <Input placeholder="비고" className="h-[44px]" {...field} />} />
                        </div>
                    </div>
                </div>

                {/* 정보통신표준총회 위원 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="정보통신표준총회 위원" />
                    <div className="p-2.5">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="성명" />
                                    <Controller
                                        name="memberGeneralAssemblyInformationCommunicationStandardsName"
                                        control={control}
                                        render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />}
                                    />
                                    {/*<Button onClick={() => setIsMemberModalOpen(true)} text="찾기" color="text-[#fff]" bg="bg-[#052561]" width="w-[86px] min-w-[86px]" height="h-[44px]" />*/}
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="부서" />
                                    <Controller name="memberDept" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="직위" />
                                    <Controller name="memberPosition" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="전화번호" />
                                    <Controller name="memberTel" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="E-mail" />
                                    <Controller name="memberEmail" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="FAX" />
                                    <Controller name="memberFax" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 연락실무자 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="연락실무자" />
                    <div className="p-2.5">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="성명" />
                                    <Controller name="liaisonPractitioner" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                    {/*<Button onClick={() => setIsLiaisonPractitionerModalOpen(true)} text="찾기" color="text-[#fff]" bg="bg-[#052561]" width="w-[86px] min-w-[86px]" height="h-[44px]" />*/}
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="부서" />
                                    <Controller name="liaisonDept" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="직위" />
                                    <Controller name="liaisonPosition" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="전화번호" />
                                    <Controller name="liaisonTel" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="E-mail" />
                                    <Controller name="liaisonEmail" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="FAX" />
                                    <Controller name="liaisonFax" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TTA 내부추천자 섹션(표시만 필요하면 RHF 필드 생략 가능) */}

                {/* 세금계산서 발행정보 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="세금계산서 발행정보" />
                    <div className="p-2.5">
                        <div className="mb-2.5 grid grid-cols-[434px_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="성명" />
                                <Controller name="taxName" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                                {/*<Button text="찾기" color="text-[#fff]" bg="bg-[#052561]" width="w-[86px] min-w-[86px]" height="h-[44px]" />*/}
                            </div>
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="사업자등록증" width="w-[126px]" />
                                <Controller
                                    name="taxBizRegFileList"
                                    control={control}
                                    render={({ field }) => (
                                        <Upload
                                            beforeUpload={() => false} // 자동 업로드 방지
                                            fileList={field.value}
                                            onChange={({ fileList }) => field.onChange(fileList)}
                                            maxCount={1}
                                            listType="text"
                                        >
                                            <Button text="파일 선택" color="text-[#fff]" bg="bg-[#052561]" width="w-[86px] min-w-[86px]" height="h-[44px]" />
                                        </Upload>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="전화번호" />
                                <Controller name="taxTel" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                            </div>
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="E-mail" />
                                <Controller name="taxEmail" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                            </div>
                        </div>
                        <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="업종" />
                                <Controller name="taxBizType" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                            </div>
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="업태" />
                                <Controller name="taxBizItem" control={control} render={({ field }) => <Input placeholder="txt" className="h-[44px]" {...field} />} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 업체 배정 부담금 */}
            <TableTitle title="업체 배정 부담금" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="업체 축약명" />
                    <div className="p-2.5">
                        <Controller name="shortName" control={control} render={({ field }) => <Input placeholder="업체 축약명" className="h-[44px]" {...field} />} />
                    </div>
                    <TitleCell title="업태구분" />
                    <div className="grid h-[64px] w-full grid-cols-[1fr] p-2.5">
                        <Controller
                            name="businessStatusClassification"
                            control={control}
                            render={({ field }) => <Select className="h-[44px]" placeholder="선택" options={OPT_BIZ_STATUS} value={field.value} onChange={field.onChange} />}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="분담금액" />
                    <div className="flex items-center p-2.5">
                        <Controller name="contributionAmount" control={control} render={({ field }) => <Input placeholder="0,000" className="h-[44px] flex-1" {...field} />} />
                        <span className="ml-2">천원</span>
                    </div>
                    <TitleCell title="출연금액" />
                    <div className="flex items-center p-2.5">
                        <Controller name="donationAmount" control={control} render={({ field }) => <Input placeholder="0,000" className="h-[44px] flex-1" {...field} />} />
                        <span className="ml-2">천원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="납입액" />
                    <div className="flex items-center p-2.5">
                        <Controller name="paidAmount" control={control} render={({ field }) => <Input placeholder="0,000" className="h-[44px] flex-1" {...field} />} />
                        <span className="ml-2">천원</span>
                    </div>
                    <TitleCell title="구좌수" />
                    <div className="flex items-center p-2.5">
                        <Controller name="accountCount" control={control} render={({ field }) => <Input placeholder="0,000" className="h-[44px] flex-1" {...field} />} />
                        <span className="ml-2">구좌</span>
                    </div>
                </div>
            </div>

            {/* 비고 */}
            <TableTitle title="비고" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="특이사항" />
                    <div className="flex-1 grow p-2.5">
                        <Controller name="note" control={control} render={({ field }) => <TextArea placeholder="txt" className="min-h-[110px] w-[100%]" autoSize={{ minRows: 5 }} {...field} />} />
                    </div>
                </div>
            </div>

            {/* 하단 버튼 */}
            <div className="mt-[34px] flex h-[44px] items-center justify-between self-stretch">
                <Button text="이전화면" color="text-[#1e2124]" border="border border-solid border-[#cdd1d0]" bg="bg-[#fff]" width="w-[140px]" height="h-[44px]" onClick={() => router.back()} />
                <div className="flex items-center gap-3">
                    <Button
                        text="이력 확인"
                        onClick={() => setIsHistoryModalOpen(true)}
                        color="text-[#256ef4]"
                        border="border border-solid border-[#256ef4]"
                        bg="bg-white"
                        width="w-[140px]"
                        height="h-[44px]"
                    />
                    <Button text="사업참가증 확인" onClick={() => setIsCertificateModalOpen(true)} color="text-[#fff]" bg="bg-[#256ef4]" width="w-[140px]" height="h-[44px]" />
                    <Button text="수정" color="text-[#fff]" bg="bg-[#052561]" width="w-[140px]" height="h-[44px]" onClick={handleSubmit(onValid)} />
                </div>
            </div>

            {/* 모달들 */}
            {isHistoryModalOpen && (
                <Modal width="w-[1268px]" onClose={() => setIsHistoryModalOpen(false)} title={'이력사항'}>
                    <HistoryModal
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={historyCurrentPage}
                        onPageChange={setHistoryCurrentPage}
                        renderCount={10}
                        participantId={participantId}
                    />
                </Modal>
            )}
            {isCertificateModalOpen && (
                <Modal width="w-[750px]" onClose={() => setIsCertificateModalOpen(false)} title={'사업참가확인증'}>
                    <CertificateModal modalData={modalInfoData} />
                </Modal>
            )}
            {isMemberModalOpen && (
                <Modal width="w-[1268px]" onClose={() => setIsMemberModalOpen(false)} title={'정보통신표준총회 위원'}>
                    <MemberModal
                        onClick={(val) => setValue('memberGeneralAssemblyInformationCommunicationStandardsName', val)}
                        onClose={() => setIsMemberModalOpen(false)}
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={historyCurrentPage}
                        onPageChange={setHistoryCurrentPage}
                        renderCount={10}
                    />
                </Modal>
            )}
            {isLiaisonPractitionerModalOpen && (
                <Modal width="w-[1268px]" onClose={() => setIsLiaisonPractitionerModalOpen(false)} title={'정보통신표준총회 위원'}>
                    <MemberModal
                        onClick={(val) => setValue('liaisonPractitioner', val)}
                        onClose={() => setIsLiaisonPractitionerModalOpen(false)}
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={liaisonPractitionerCurrentPage}
                        onPageChange={setLiaisonPractitionerCurrentPage}
                        renderCount={10}
                    />
                </Modal>
            )}
        </>
    );
}
