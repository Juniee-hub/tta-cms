'use client';

import React from 'react';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import ContentCell from '@/components/new_cms/bpt/table/tableB/ContentCell';
import GeneralFileInput from '../../common/input/GeneralFileInput';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import Input from '@/components/new_cms/common/form/Input';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import ControlDatePicker from '../../common/datepicker/ControlDatePicker';
import { format, set } from 'date-fns';

interface Props {
    onSendMail: () => void;
}

const PaymentCertificateModal = ({ onSendMail }: Props) => {
    const [selectedDate, setSelectedDate] = useState<Date>();

    const endOfYearDate = selectedDate ? format(set(selectedDate, { month: 11, date: 31 }), 'yyyy-MM-dd') : 'YYYY-12-31';

    return (
        <div>
            <div className="border-t border-[#1e2124]">
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="직인 등록" />
                    <ContentCell>
                        <GeneralFileInput />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="No." />
                    <ContentCell>
                        <Input placeholder="" className="h-[40px]" width="w-[470px]" />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="회사(단체)명" />
                    <ContentCell>
                        <Content text="(재)한국화학융합시험연구원" />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="주소" />
                    <ContentCell>
                        <Content text="경기도 과천시 교육원로 98" />
                    </ContentCell>
                </div>

                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="대표자명" />
                    <ContentCell>
                        <Content text="(재)한국화학융합시험연구원" />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="사업참가일" />
                    <ContentCell>
                        <DatePicker width={'w-[470px]'} />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="기간" />
                    <ContentCell>
                        <div className="flex items-center gap-[10px]">
                            <ControlDatePicker width={'w-[470px]'} selected={selectedDate} onSelect={setSelectedDate} />
                            <p className="text-[15px] font-semibold text-[#131416]">{endOfYearDate}</p>
                        </div>
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="사업참가구분" />
                    <ContentCell>
                        <Content text="정회원" />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="분담등급" />
                    <ContentCell>
                        <Input placeholder="" className="h-[40px]" width="w-[470px]" />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="직인 등록" />
                    <ContentCell>
                        <GeneralFileInput />
                    </ContentCell>
                </div>
            </div>
            <div className="mb-[24px] mt-[24px]">
                <p className="text-center text-[15px] font-semibold text-[#131416]">
                    위 회사(협회, 연구소, 원)는 <span className="text-[#0b50d0]">본 협회 사업참가규정 제3조에 의한 2025년도 사업참가자임</span>을 확인함.
                </p>
            </div>
            <div className="border-t border-[#1e2124]">
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="확인일" />
                    <ContentCell>
                        <DatePicker width={'w-[470px]'} />
                    </ContentCell>
                </div>
                <div className="grid  grid-cols-[180px_1fr] border-b border-[#cdd1d0]">
                    <TitleCell title="확인자 명" />
                    <ContentCell>
                        <div className="flex items-center gap-2.5 ">
                            <p className="text-[15px] font-semibold  text-[#131416]">회장</p>
                            <Input placeholder="" className="h-[40px] grow-0" width="w-[433px]" />
                            <p className="text-[15px] font-semibold  text-[#131416]">(인)</p>
                        </div>
                    </ContentCell>
                </div>
            </div>
            <div className="mt-[24px] flex items-center justify-center gap-2.5 self-stretch">
                <Button width="w-[108px]" fontWeight="bold" variant="default">
                    뒤로
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onSendMail}>
                    발송
                </Button>
            </div>
        </div>
    );
};

export default PaymentCertificateModal;
