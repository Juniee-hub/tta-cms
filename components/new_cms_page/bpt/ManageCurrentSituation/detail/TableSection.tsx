'use client';

import { useState } from 'react';
import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import Input from '@/components/new_cms/common/form/Input';
import Label from '@/components/new_cms/common/form/Label';
import Button from '@/components/new_cms/common/form/Button';
import { SingleFileInput } from '@/components/new_cms/common/form/FileInput';
import DatePicker from '@/components/new_cms/common/form/Datepicker';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Dropdown from '@/components/new_cms/common/form/Dropdown';
import Textarea from '@/components/new_cms/common/form/Textarea';
import BlueLabel from '@/components/new_cms/common/form/BlueLabel';
import Modal from '@/components/new_cms/bpt/modal';
import HistoryModal from '@/components/new_cms/bpt/modal/HistoryModal';
import CertificateModal from '@/components/new_cms/bpt/modal/CertificateModal';
import MemberModal from '@/components/new_cms/bpt/modal/MemberModal';

export default function ParticipantForm() {
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
    const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

    const [participantData, setParticipantData] = useState({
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
    });

    const handleInputChange = (field: string, value: string) => {
        setParticipantData((prev) => ({ ...prev, [field]: value }));
    };

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/forum/news?page=${pageNumber}`);
    };

    return (
        <>
            {/* <TableTitle title="사업참가자 현황"></TableTitle> */}
            <div className="mt-[21px] border-t border-[#1e2124]">
                {/* 회사 정보 섹션 */}
                <div className="grid grid-cols-[210px_1fr_1fr] border-b">
                    <TitleCell title="회사(단체명)" />
                    <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <div className="flex items-center gap-[10px] self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <Label text="한글" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="회사(단체)명" className="h-[44px]" value={participantData.companyName} onChange={(e) => handleInputChange('companyName', e.target.value)} />
                        </div>
                        <div className="flex items-center gap-[10px] self-stretch">
                            <Label text="영문" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="회사(단체)명" className="h-[44px]" value={participantData.companyName} onChange={(e) => handleInputChange('companyName', e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <div className="grid grid-cols-[210px_1fr] border-b border-[#cdd1d0]">
                            <TitleCell title="사업자 번호" />
                            <div className="p-2.5 ">
                                <Input className="h-[44px]" placeholder="사업자번호" value={participantData.businessNumber} onChange={(e) => handleInputChange('businessNumber', e.target.value)} />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="법인번호" />
                            <div className="p-2.5 ">
                                <Input className="h-[44px]" placeholder="법인번호" value={participantData.corporateNumber} onChange={(e) => handleInputChange('corporateNumber', e.target.value)} />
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
                            <Input
                                className="h-[44px]"
                                placeholder="00000"
                                width="w-[458px] max-w-[458px]"
                                value={participantData.postalCode}
                                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                            />
                            <Button text="우편번호 검색" color="text-[#fff]" bg="bg-[#052561]" width="w-[auto]" height="h-[40px]" />
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <Label text="(한글)" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="한글 주소명" className="h-[44px]  flex-1" value={participantData.addressKorean} onChange={(e) => handleInputChange('addressKorean', e.target.value)} />
                        </div>
                        <div className="flex items-center gap-[10px]">
                            <Label text="(영문)" width="w-[52px] min-w-[52px]" />
                            <Input placeholder="영문 주소명" className="h-[44px] flex-1" value={participantData.addressEnglish} onChange={(e) => handleInputChange('addressEnglish', e.target.value)} />
                        </div>
                    </div>
                </div>

                {/* 연락처 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="전화번호" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="010-1111-1111" value={participantData.phoneNumber} onChange={(e) => handleInputChange('phoneNumber', e.target.value)} />
                    </div>
                    <TitleCell title="홈페이지" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="URL" value={participantData.website} onChange={(e) => handleInputChange('website', e.target.value)} />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="대표자명" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="010-1111-1111" value={participantData.representativeName} onChange={(e) => handleInputChange('representativeName', e.target.value)} />
                    </div>
                    <TitleCell title="직위" />
                    <div className="p-2.5">
                        <Input className="h-[44px]" placeholder="직위" value={participantData.position} onChange={(e) => handleInputChange('position', e.target.value)} />
                    </div>
                </div>

                {/* 등록 및 비용 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="설립년월일" />
                    <div className="p-2.5">
                        <DatePicker placeholder="YYYY.MM.DD" value={participantData.registrationDate} onChange={(date) => handleInputChange('registrationDate', date)} />
                    </div>
                    <TitleCell
                        title="자본금
                    "
                    />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="h-[44px] flex-1" value={participantData.paymentAmount} onChange={(e) => handleInputChange('paymentAmount', e.target.value)} />
                        <span className="ml-2">백만원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연간매출액(전전년도)" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" value={participantData.exhibitionFee} onChange={(e) => handleInputChange('exhibitionFee', e.target.value)} />
                        <span className="ml-2">백만원</span>
                    </div>
                    <TitleCell title="예산액(금년도)" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="h-[44px] flex-1" value={participantData.expectedContract} onChange={(e) => handleInputChange('expectedContract', e.target.value)} />
                        <span className="ml-2">백만원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="종업원수" />
                    <div className="p-2.5">
                        <Input
                            placeholder="000"
                            width="max-w-[520px] min-w-[520px]"
                            className="h-[44px] flex-1"
                            value={participantData.promotionCount}
                            onChange={(e) => handleInputChange('promotionCount', e.target.value)}
                        />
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
                            <Checkbox label="표준화자문/구현지원/멘토링" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="정부사업 프로젝트" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="위원회이슈 수동참여" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox label="당사 개발 표준제안(에디터)/포럼표준" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="3GPP/oneM2M 참여" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="시험인증 혜택" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox label="시험인증 혜택" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="지인 소개" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="표준화 동향 파악" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="특허 관련" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="의장단 역할/포럼 사무국 간사역할 수행" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-3">
                            <Checkbox label="기타" isChecked={false} setIsChecked={() => {}} />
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
                            <div className="p-2.5">
                                <Dropdown
                                    width="w-full"
                                    height="h-[40px]"
                                    selectOptions={[
                                        { value: 'option0', label: '선택' },
                                        { value: 'option1', label: '정회원' },
                                        { value: 'option2', label: '준회원' },
                                        { value: 'option3', label: '협력회원' },
                                    ]}
                                    defaultSelectValue="option1"
                                    onSelectChange={(val) => console.log('Selected:', val)}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="국제협력프로그램" />
                            <div className="flex items-center gap-2.5 p-2.5">
                                <Checkbox label="미참가" isChecked={false} setIsChecked={() => {}} />
                                <Checkbox label="oneM2M" isChecked={false} setIsChecked={() => {}} />
                                <Checkbox label="3GPP" isChecked={false} setIsChecked={() => {}} />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[210px_1fr] ">
                        <TitleCell title={`업체유형\n(비고)`} />
                        <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                            <div className="flex flex-col gap-2.5 self-stretch border-b border-[#cdd1d0] pb-2.5">
                                <Dropdown
                                    width="w-full"
                                    height="h-[40px]"
                                    selectOptions={[
                                        { value: 'option0', label: '선택' },
                                        { value: 'option1', label: '통신사업자' },
                                        { value: 'option2', label: '일반업체' },
                                        { value: 'option3', label: '협회 및 조합' },
                                        { value: 'option4', label: '연구소' },
                                        { value: 'option5', label: '방송사' },
                                        { value: 'option6', label: '기타' },
                                    ]}
                                    defaultSelectValue="option1"
                                    onSelectChange={(val) => console.log('Selected:', val)}
                                />
                            </div>
                            <Input placeholder="비고" className="flex-1" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[1fr_1fr] border-b">
                    <div className="flex flex-col">
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title={`정보통신표준총회\n위원`} />
                            <div className="p-2.5">
                                <Dropdown
                                    width="w-full"
                                    height="h-[40px]"
                                    selectOptions={[
                                        { value: 'option0', label: '선택' },
                                        { value: 'option1', label: '정회원' },
                                        { value: 'option2', label: '준회원' },
                                        { value: 'option3', label: '협력회원' },
                                    ]}
                                    defaultSelectValue="option1"
                                    onSelectChange={(val) => console.log('Selected:', val)}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="국제협력프로그램" />
                            <div className="flex items-center gap-2.5 p-2.5">
                                <Checkbox label="미참가" isChecked={false} setIsChecked={() => {}} />
                                <Checkbox label="oneM2M" isChecked={false} setIsChecked={() => {}} />
                                <Checkbox label="3GPP" isChecked={false} setIsChecked={() => {}} />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[210px_1fr] ">
                        <TitleCell title={`업체유형\n(비고)`} />
                        <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                            <div className="flex flex-col gap-2.5 self-stretch border-b border-[#cdd1d0] pb-2.5">
                                <Dropdown
                                    width="w-full"
                                    height="h-[40px]"
                                    selectOptions={[
                                        { value: 'option0', label: '선택' },
                                        { value: 'option1', label: '통신사업자' },
                                        { value: 'option2', label: '일반업체' },
                                        { value: 'option3', label: '협회 및 조합' },
                                        { value: 'option4', label: '연구소' },
                                        { value: 'option5', label: '방송사' },
                                        { value: 'option6', label: '기타' },
                                    ]}
                                    defaultSelectValue="option1"
                                    onSelectChange={(val) => console.log('Selected:', val)}
                                />
                            </div>
                            <Input placeholder="비고" className="flex-1" />
                        </div>
                    </div>
                </div>

                {/* 정보통신표준화위원 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="정보통신표준화위원 위원" />
                    <div className="p-2.5">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow gap-2.5">
                                    <BlueLabel text="성명" />
                                    <Input placeholder="txt" className="h-[44px]" />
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
                                    <Input placeholder="txt" className="h-[44px]" />
                                    <Button text="찾기" color="text-[#fff]" bg="bg-[#052561]" width="w-[86px] min-w-[86px]" height="h-[44px]" />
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
            <TableTitle title="업체 배정 부담금"></TableTitle>
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="업체 축약명" />
                    <div className="p-2.5">
                        <Input placeholder="010-1111-1111" className="h-[44px]" />
                    </div>
                    <TitleCell title="업태구분" />
                    <div className="p-2.5">
                        <Dropdown
                            width="w-full"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '옵션1' },
                                { value: 'option3', label: '옵션2' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => console.log('Selected:', val)}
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
            <TableTitle title="비고"></TableTitle>
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="특이사항" />
                    <div className="flex-1 grow p-2.5">
                        <Textarea placeholder="txt" className="min-h-[110px] w-[100%] flex-1 grow" />
                    </div>
                </div>
            </div>
            <div className="mt-[34px] flex h-[44px] items-center justify-between self-stretch">
                <Button text="이전화면" color="text-[#1e2124]" border="border border-solid border-[#cdd1d0]" bg="bg-[#fff]" width="w-[140px]" height="h-[44px]" />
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
                    <Button text="수정" color="text-[#fff]" bg="bg-[#052561]" width="w-[140px]" height="h-[44px]" />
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
                    <HistoryModal selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} currentPage={currentPage} onPageChange={onPageChange} renderCount={10} />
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
                    <MemberModal selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} currentPage={currentPage} onPageChange={onPageChange} renderCount={10} />
                </Modal>
            )}
        </>
    );
}
