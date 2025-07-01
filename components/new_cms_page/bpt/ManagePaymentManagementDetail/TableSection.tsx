'use client';

import { useState } from 'react';
import React from 'react';
import { useRouter } from 'next/navigation';
import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import Input from '@/components/new_cms/common/form/Input';
import Button from '@/components/ui/new-cms/Button';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Modal from '@/components/new_cms/bpt/modal';
import PaymentCertificateModal from '@/components/new_cms/bpt/modal/PaymentCertificateModal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import ControlDatePicker from '@/components/new_cms/common/datepicker/ControlDatePicker';

const mockData = {
    id: '',
    link: { link: ``, data: 'YYYY년' },
    shareMoney: { data: `000`, unit: `천원` },
    payMoney: { data: `000`, unit: `천원` },
    paymentDay: 'YYYY-MM-DD',
    participationClassification: '정회원',
    accountNumber: '00 구좌',
    inputDate: 'YYYY-MM-DD',
};

const columns = [
    { key: 'link', label: '연도', width: 'w-full', className: 'text-center' },
    { key: 'shareMoney', label: '분담금액(천원)', width: 'w-full', className: 'text-right' },
    { key: 'payMoney', label: '납부금액(천원)', width: 'w-full', className: 'text-right' },
    { key: 'paymentDay', label: '회비납입일', width: 'w-full', className: 'text-center' },
    { key: 'participationClassification', label: '참가구분', width: 'w-full', className: 'text-center' },
    { key: 'accountNumber', label: '구좌수', width: 'w-full', className: 'text-center' },
    { key: 'inputDate', label: '입력일', width: 'w-full', className: 'text-center' },
];

export default function TableSection() {
    const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const router = useRouter();
    const [formData, setFormData] = useState<{
        year: string;
        sharedAmt: string;
        payAmt: string;
        date: Date | null;
        classification: string;
        accountAmt: string;
    }>({
        year: '',
        sharedAmt: '',
        payAmt: '',
        date: null,
        classification: '',
        accountAmt: '',
    });

    const onChangeFormData = (key: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onOpenCertificateModal = () => {
        setIsCertificateModalOpen(true);
    };

    const onMoveList = () => {
        router.push('/bpt/manage/payment-management');
    };

    const onSendMail = () => {
        setIsCertificateModalOpen(false);
        setIsEmailModalOpen(true);
    };

    const TableTitle = (title: string) => {
        return <p className="mb-[11px] mt-[20px] text-[18px] font-semibold text-[#131416]">{title}</p>;
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue === '' ? label : currentValue}`;
    };

    const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['정회원', '준회원', '협력회원'];

    const onModifyDetail = () => {
        const isConfirmed = window.confirm('업체 배정 분담금을 수정 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 수정된 내용 저장
        }
    };
    const onSaveNew = () => {
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 데이터 저장
            onOpenCertificateModal();
        }
    };

    const onReset = () => {
        setFormData({
            year: '',
            sharedAmt: '',
            payAmt: '',
            date: null,
            classification: '',
            accountAmt: '',
        });
    };

    return (
        <>
            <p className=" text-[24px] font-semibold  text-[#131416]">회원사 관리</p>
            {TableTitle('업체 배정 부담금')}
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="업체 축약명" />
                    <div className="p-2.5">
                        <Input placeholder="010-1111-1111" className="h-[44px]" />
                    </div>
                    <TitleCell title="가입일" />
                    <div className="w-full p-2.5">
                        <DatePicker width={'w-[540px]'} />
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

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="업체명" />
                    <div className="flex items-center p-2.5">
                        <Content text="업체명" />
                    </div>
                </div>
                <div className="mt-[20px] flex justify-end">
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onModifyDetail}>
                        수정
                    </Button>
                </div>
            </div>
            {TableTitle('신규입력')}
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연도" />
                    <div className="p-2.5">
                        <Input placeholder="010-1111-1111" className="h-[44px]" value={formData.year} onChange={(e) => onChangeFormData('year', e.currentTarget.value)} />
                    </div>
                    <TitleCell title="분담금액(천원)" />
                    <div className="p-2.5">
                        <Input placeholder="0,000" className="h-[44px]" value={formData.sharedAmt} onChange={(e) => onChangeFormData('sharedAmt', e.currentTarget.value)} />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="납부금액(천원)" />
                    <div className="p-2.5">
                        <Input placeholder="0,000" className="h-[44px]" value={formData.payAmt} onChange={(e) => onChangeFormData('payAmt', e.currentTarget.value)} />
                    </div>
                    <TitleCell title="회비납입일" />
                    <div className="w-full p-2.5">
                        <ControlDatePicker width={'w-[540px]'} selected={formData.date || undefined} onSelect={(date) => onChangeFormData('date', date)} />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="참가구분" />
                    <div className="grid h-[64px] w-[263.75px] grid-cols-[1fr] p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.classification)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                            currentValue={formData.classification}
                            onChangeValue={(val) => onChangeFormData('classification', val)}
                        />
                    </div>
                    <TitleCell title="구좌수" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" value={formData.accountAmt} onChange={(e) => onChangeFormData('accountAmt', e.currentTarget.value)} />
                        <span className="ml-2">구좌</span>
                    </div>
                </div>

                <div className="mt-[20px] flex justify-end gap-[12px]">
                    <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onSaveNew}>
                        저장
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onReset}>
                        초기화
                    </Button>
                </div>
            </div>
            {TableTitle('분담금 납부 내역')}
            <div className="border-t border-[#1e2124]">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column, idx) => (
                                <TableHeaderCell key={column.key + idx} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: 3 }, () => ({ ...mockData })).map((data, idx) => (
                            <TableRowCell
                                key={data.id + idx}
                                data={data}
                                isSelected={selectedRows.includes(data.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                columns={columns}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-[20px] flex justify-start gap-[12px]">
                <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onMoveList}>
                    목록
                </Button>
            </div>
            {isCertificateModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsCertificateModalOpen(false);
                    }}
                    title={'사업참가확인증'}
                >
                    <PaymentCertificateModal onSendMail={onSendMail} />
                </Modal>
            )}
            {isEmailModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsEmailModalOpen(false);
                    }}
                    title={'메일발송'}
                >
                    <EmailModal
                        onGoBack={() => {
                            setIsEmailModalOpen(false);
                        }}
                    />
                </Modal>
            )}
        </>
    );
}
