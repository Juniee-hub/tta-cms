'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import React from 'react';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import Input from '@/components/new_cms/common/form/Input';
import Label from '@/components/new_cms/common/form/Label';
import Button from '@/components/new_cms/common/form/Button';
import { SingleFileInput } from '@/components/new_cms/common/form/FileInput';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Textarea from '@/components/new_cms/common/form/Textarea';
import BlueLabel from '@/components/new_cms/common/form/BlueLabel';
import Modal from '@/components/new_cms/bpt/modal';
import HistoryModal from '@/components/new_cms/bpt/modal/HistoryModal';
import CertificateModal from '@/components/new_cms/bpt/modal/CertificateModal';
import MemberModal from '@/components/new_cms/bpt/modal/MemberModal';

export default function ParticipantForm() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
    const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
    const [isLiaisonPractitionerModalOpen, setIsLiaisonPractitionerModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        companyName: '',
        businessNumber: '',
        representativeName: '',
        businessType: '',
        phoneNumber: '',
        mobileNumber: '',
        registrationDate: '',
        participationFee: '0',
        additionalFee: '0',
        accountNumber: '',
        corporateNumber: '',
        postalCode: '',
        addressKorean: '',
        addressEnglish: '',
        website: '',
        position: '',
        paymentAmount: '',
        exhibitionFee: '',
        expectedContract: '',
        promotionCount: '',
        companyInfo: '',
        businessParticipationClassification: '',
        memberGeneralAssemblyInformationCommunicationStandardsCate: '',
        memberGeneralAssemblyInformationCommunicationStandardsName: '',
        companyType: '',
        businessStatusClassification: '',
        liaisonPractitioner: '',
    });

    const DROPDOWN_ITEMS_CONDITION_businessParticipationClassification = ['선택', '정회원', '준회원', '협력회원'];

    //TODO: 드롭 다운 리스트 및 명칭 확인 필요
    const DROPDOWN_ITEMS_CONDITION_businessStatusClassification = ['선택', '정회원', '준회원', '협력회원'];

    const DROPDOWN_ITEMS_CONDITION_memberGeneralAssemblyInformationCommunicationStandardsCate = ['선택', '정회원', '준회원', '협력회원'];
    const DROPDOWN_ITEMS_CONDITION_companyType = ['선택', '통신사업자', '일반업체', '협회 및 조합', '연구소', '방송사', '기타'];

    const onChangeFormData = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const [historyCurrentPage, setHistoryCurrentPage] = useState(1);
    const [memberCurrentPage, setMemberCurrentPage] = useState(1);
    const [liaisonPractitionerCurrentPage, setLiaisonPractitionerCurrentPage] = useState(1);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    //TODO: 모달별 페이지네이션 이벤트 등록
    const onHistoryModalPageChange = (num: number) => {
        setHistoryCurrentPage(num);
    };
    const onMemberModalPageChange = (num: number) => {
        setMemberCurrentPage(num);
    };
    const onLiaisonPractitionerModalPageChange = (num: number) => {
        setLiaisonPractitionerCurrentPage(num);
    };

    const onSearchPostalCode = () => {
        //TODO: - 클릭 시 우편번호 검색 팝업 표출
        //TODO:- 주소 선택 시 우편번호 자동 기입
        //TODO:- 상세 주소 한글/영문 텍스트 입력 필드
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '' ? currentValue : label}`;
    };

    const onModifyDetail = () => {
        const isConfirmed = window.confirm('수정 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 수정사항 저장 및 이력에 자동 추가
        }
    };

    const onGoBack = () => {
        router.back();
    };

    return (
        <>
            <div className="mt-[21px] border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_1fr] border-b">
                    <TitleCell title="회사(단체명)" />
                    <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <div className="flex items-center gap-[10px] self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <Label text="한글" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="회사(단체)명" className="h-[44px]" />
                        </div>
                        <div className="flex items-center gap-[10px] self-stretch">
                            <Label text="영문" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="회사(단체)명" className="h-[44px]" />
                        </div>
                    </div>
                    <div>
                        <div className="grid grid-cols-[210px_1fr] border-b border-[#cdd1d0]">
                            <TitleCell title="사업자 번호" />
                            <div className="p-2.5 ">
                                <Input className="h-[44px]" placeholder="사업자번호" />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="법인번호" />
                            <div className="p-2.5 ">
                                <Input className="h-[44px]" placeholder="법인번호" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 주소 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="주소" />
                    <div className="flex flex-col gap-2 p-2.5">
                        <div className="flex items-center gap-[10px]">
                            <Label text="우편번호" width="w-[52px] min-w-[52px]" />
                            <Input className="h-[44px]" placeholder="00000" width="w-[458px] max-w-[458px]" />
                            <Button text="우편번호 검색" color="text-[#fff]" bg="bg-[#052561]" width="w-[auto]" height="h-[40px]" onClick={onSearchPostalCode} />
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <Label text="(한글)" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="한글 주소명" className="h-[44px]  flex-1" />
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <Label text="(영문)" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="영문 주소명" className="h-[44px] flex-1" />
                        </div>
                    </div>
                </div>

                {/* 연락처 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="전화번호" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="010-1111-1111" />
                    </div>
                    <TitleCell title="홈페이지" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="URL" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="대표자명" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="010-1111-1111" />
                    </div>
                    <TitleCell title="직위" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="직위" />
                    </div>
                </div>

                {/* 등록 및 비용 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="설립년월일" />
                    <div className="p-2.5">
                        <DatePicker width="w-[100%]" />
                    </div>
                    <TitleCell
                        title="자본금
                    "
                    />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="h-[44px] flex-1" />
                        <span className="ml-2">백만원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연간매출액(전전년도)" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">백만원</span>
                    </div>
                    <TitleCell title="예산액(금년도)" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="h-[44px] flex-1" />
                        <span className="ml-2">백만원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="종업원수" />
                    <div className="p-2.5">
                        <Input placeholder="000" width="max-w-[520px] min-w-[520px]" className="h-[44px] flex-1" />
                    </div>
                </div>

                {/* 기업정보 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title={`가입동기\n(표준화 활동계획)`} />

                    <div className="p-2.5">
                        <Textarea placeholder="" className="min-h-[100px]" />
                    </div>
                </div>

                {/* 체크박스 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title={`가입동기\n(표준화 활동계획)`} />
                    <div className="flex grow flex-col justify-center gap-6 border-solid border-[#cdd1d0] bg-white px-2.5 py-5">
                        <div className="flex items-center gap-9">
                            <Checkbox label="표준화자문/구현지원/멘토링" />
                            <Checkbox label="정부사업 프로젝트" />
                            <Checkbox label="위원회이슈 수동참여" />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox label="당사 개발 표준제안(에디터)/포럼표준" />
                            <Checkbox label="3GPP/oneM2M 참여" />
                            <Checkbox label="시험인증 혜택" />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox label="시험인증 혜택" />
                            <Checkbox label="지인 소개" />
                            <Checkbox label="표준화 동향 파악" />
                            <Checkbox label="특허 관련" />
                            <Checkbox label="의장단 역할/포럼 사무국 간사역할 수행" />
                        </div>

                        <div className="flex items-center gap-3">
                            <Checkbox label="기타" />
                            <Input placeholder="000" width="max-w-[510px]" className="h-[44px]" />
                        </div>
                    </div>
                </div>

                {/* 주요사업 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="주종사업" />
                    <div className="w-[100%] flex-1 p-2.5">
                        <Input placeholder="주종사업" className="h-[44px]" width="w-[100%]" />
                    </div>
                    <TitleCell title="관심PG 및 관심분야" />
                    <div className="w-[100%] flex-1 p-2.5">
                        <Input placeholder="txt" className="h-[44px]" width="w-[100%]" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="주요제품" />
                    <div className="w-[100%] flex-1 p-2.5">
                        <Input placeholder="000" className="h-[44px]" width="max-w-[520px] min-w-[520px]" />
                    </div>
                </div>

                {/* 사업참가구분 섹션 */}
                <div className="grid grid-cols-[1fr_1fr] border-b">
                    <div className="flex flex-col">
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="사업참가구분" />
                            <div className="grid h-[64px] grid-cols-[1fr] p-2.5">
                                <Dropdown
                                    label={labelHandler('선택', formData.businessParticipationClassification)}
                                    items={DROPDOWN_ITEMS_CONDITION_businessParticipationClassification}
                                    currentValue={formData.businessParticipationClassification}
                                    onChangeValue={(val) => onChangeFormData('businessParticipationClassification', val)}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="국제협력프로그램" />
                            <div className="flex items-center gap-2.5 p-2.5">
                                <Checkbox label="미참가" />
                                <Checkbox label="oneM2M" />
                                <Checkbox label="3GPP" />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[210px_1fr] ">
                        <TitleCell title={`업체유형\n(비고)`} />
                        <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                            <div className="grid  h-[54px]  w-full grid-cols-[1fr] flex-col gap-2.5 self-stretch border-b border-[#cdd1d0] pb-2.5">
                                <Dropdown
                                    label={labelHandler('선택', formData.companyType)}
                                    items={DROPDOWN_ITEMS_CONDITION_companyType}
                                    currentValue={formData.companyType}
                                    onChangeValue={(val) => onChangeFormData('companyType', val)}
                                />
                            </div>
                            <Input placeholder="비고" className="flex-1" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[1fr_1fr] border-b">
                    <div className="flex flex-col">
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title={`정보통신표준총회\n위원`} className="h-[64px]" />
                            <div className="grid h-[64px] grid-cols-[1fr] p-2.5">
                                <Dropdown
                                    label={labelHandler('선택', formData.memberGeneralAssemblyInformationCommunicationStandardsCate)}
                                    items={DROPDOWN_ITEMS_CONDITION_memberGeneralAssemblyInformationCommunicationStandardsCate}
                                    currentValue={formData.memberGeneralAssemblyInformationCommunicationStandardsCate}
                                    onChangeValue={(val) => onChangeFormData('memberGeneralAssemblyInformationCommunicationStandardsCate', val)}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="국제협력프로그램" className="h-[64px]" />
                            <div className="flex items-center gap-2.5 p-2.5">
                                <Checkbox label="미참가" />
                                <Checkbox label="oneM2M" />
                                <Checkbox label="3GPP" />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[210px_1fr] ">
                        <TitleCell title={`업체유형\n(비고)`} />
                        <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                            <div className="flex h-[54px] flex-col gap-2.5 self-stretch border-b border-[#cdd1d0] pb-2.5">
                                <Dropdown
                                    label={labelHandler('선택', formData.companyType)}
                                    items={DROPDOWN_ITEMS_CONDITION_companyType}
                                    currentValue={formData.companyType}
                                    onChangeValue={(val) => onChangeFormData('companyType', val)}
                                />
                            </div>
                            <Input placeholder="비고" className="flex-1" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="정보통신표준총회 위원" />
                    <div className="p-2.5">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="성명" />
                                    <Input
                                        placeholder="txt"
                                        className="h-[44px]"
                                        value={formData.memberGeneralAssemblyInformationCommunicationStandardsName}
                                        onChange={(e) => onChangeFormData('memberGeneralAssemblyInformationCommunicationStandardsName', e.currentTarget.value)}
                                    />
                                    <Button
                                        onClick={() => {
                                            setIsMemberModalOpen(true);
                                        }}
                                        text="찾기"
                                        color="text-[#fff]"
                                        bg="bg-[#052561]"
                                        width="w-[86px] min-w-[86px]"
                                        height="h-[44px]"
                                    />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="부서" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="직위" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="전화번호" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="E-mail" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="FAX" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="연락실무자" />
                    <div className="p-2.5">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="성명" />
                                    <Input
                                        placeholder="txt"
                                        className="h-[44px]"
                                        value={formData.liaisonPractitioner}
                                        onChange={(e) => onChangeFormData('liaisonPractitioner', e.currentTarget.value)}
                                    />
                                    <Button
                                        onClick={() => {
                                            setIsLiaisonPractitionerModalOpen(true);
                                        }}
                                        text="찾기"
                                        color="text-[#fff]"
                                        bg="bg-[#052561]"
                                        width="w-[86px] min-w-[86px]"
                                        height="h-[44px]"
                                    />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="부서" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="직위" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="전화번호" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="E-mail" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="FAX" />
                                    <Input placeholder="txt" className="h-[44px]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TTA 내부담당자 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="TTA 내부추천자" />
                    <div className="p-2.5">
                        <div className=" grid grid-cols-[1fr_1fr_1fr] gap-[24px]">
                            <div className="flex grow items-center gap-2.5">
                                <BlueLabel text="성명" />
                                <p className="text-[15px] font-normal  text-[#131416]">표준화자문/구현지원/멘토링</p>
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <BlueLabel text="부서" />
                                <p className="text-[15px] font-normal  text-[#131416]">표준화자문/구현지원/멘토링</p>
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <BlueLabel text="직위" />
                                <p className="text-[15px] font-normal  text-[#131416]">표준화자문/구현지원/멘토링</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 세금계산서 발행정보 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="세금계산서 발행정보" />
                    <div className="p-2.5">
                        <div className="mb-2.5 grid grid-cols-[434px_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="성명" />
                                <Input placeholder="txt" className="h-[44px]" />
                                <Button text="찾기" color="text-[#fff]" bg="bg-[#052561]" width="w-[86px] min-w-[86px]" height="h-[44px]" />
                            </div>
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="사업자등록증" width="w-[126px]" />

                                <SingleFileInput height="h-[44px]" />
                            </div>
                        </div>
                        <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="전화번호" />
                                <Input placeholder="txt" className="h-[44px]" />
                            </div>
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="E-mail" />
                                <Input placeholder="txt" className="h-[44px]" />
                            </div>
                        </div>
                        <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="업종" />
                                <Input placeholder="txt" className="h-[44px]" />
                            </div>
                            <div className="flex grow gap-2.5">
                                <BlueLabel text="업태" />
                                <Input placeholder="txt" className="h-[44px]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <TableTitle title="업체 배정 부담금" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="업체 축약명" />
                    <div className="p-2.5">
                        <Input placeholder="010-1111-1111" className="h-[44px]" />
                    </div>
                    <TitleCell title="업태구분" />
                    <div className="grid h-[64px] w-full grid-cols-[1fr] p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.businessStatusClassification)}
                            items={DROPDOWN_ITEMS_CONDITION_businessStatusClassification}
                            currentValue={formData.businessStatusClassification}
                            onChangeValue={(val) => onChangeFormData('businessStatusClassification', val)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="분담금액" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">천원</span>
                    </div>
                    <TitleCell title="출연금액" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">천원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="납입액" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">천원</span>
                    </div>
                    <TitleCell title="구좌수" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">구좌</span>
                    </div>
                </div>
            </div>
            <TableTitle title="비고" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="특이사항" />
                    <div className="flex-1 grow p-2.5">
                        <Textarea placeholder="txt" className="min-h-[110px] w-[100%] flex-1 grow" />
                    </div>
                </div>
            </div>
            <div className="mt-[34px] flex h-[44px] items-center justify-between self-stretch">
                <Button text="이전화면" color="text-[#1e2124]" border="border border-solid border-[#cdd1d0]" bg="bg-[#fff]" width="w-[140px]" height="h-[44px]" onClick={onGoBack} />
                <div className="flex items-center gap-3">
                    <Button
                        text="이력 확인"
                        onClick={() => {
                            setIsHistoryModalOpen(true);
                        }}
                        color="text-[#256ef4]"
                        border="border border-solid border-[#256ef4]"
                        bg="bg-white"
                        width="w-[140px]"
                        height="h-[44px]"
                    />
                    <Button
                        text="사업참가증 확인"
                        onClick={() => {
                            setIsCertificateModalOpen(true);
                        }}
                        color="text-[#fff]"
                        bg="bg-[#256ef4]"
                        width="w-[140px]"
                        height="h-[44px]"
                    />
                    <Button text="수정" color="text-[#fff]" bg="bg-[#052561]" width="w-[140px]" height="h-[44px]" onClick={onModifyDetail} />
                </div>
            </div>
            {isHistoryModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsHistoryModalOpen(false);
                    }}
                    title={'이력사항'}
                >
                    <HistoryModal
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={historyCurrentPage}
                        onPageChange={onHistoryModalPageChange}
                        renderCount={10}
                    />
                </Modal>
            )}
            {isCertificateModalOpen && (
                <Modal
                    width="w-[750px]"
                    onClose={() => {
                        setIsCertificateModalOpen(false);
                    }}
                    title={'사업참가확인증'}
                >
                    <CertificateModal />
                </Modal>
            )}
            {isMemberModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsMemberModalOpen(false);
                    }}
                    title={'정보통신표준총회 위원'}
                >
                    <MemberModal
                        onClick={(val) => onChangeFormData('memberGeneralAssemblyInformationCommunicationStandardsName', val)}
                        onClose={() => {
                            setIsMemberModalOpen(false);
                        }}
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={memberCurrentPage}
                        onPageChange={onMemberModalPageChange}
                        renderCount={10}
                    />
                </Modal>
            )}
            {isLiaisonPractitionerModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsLiaisonPractitionerModalOpen(false);
                    }}
                    title={'정보통신표준총회 위원'}
                >
                    <MemberModal
                        onClick={(val) => onChangeFormData('liaisonPractitioner', val)}
                        onClose={() => {
                            setIsLiaisonPractitionerModalOpen(false);
                        }}
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={liaisonPractitionerCurrentPage}
                        onPageChange={onLiaisonPractitionerModalPageChange}
                        renderCount={10}
                    />
                </Modal>
            )}
        </>
    );
}
