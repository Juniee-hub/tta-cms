'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Modal from '@/components/new_cms/bpt/modal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';
import PaymentCertificateModal from '@/components/new_cms/bpt/modal/PaymentCertificateModal';
import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import ControlDatePicker from '@/components/new_cms/common/datepicker/ControlDatePicker';
// NOTE: 가입일도 제어형으로 관리하기 위해 ControlDatePicker 사용
// import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/new_cms/common/form/Input';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { OPT_PARTICIPATION } from '@/components/new_cms_page/bpt/ManageCurrentSituation/detail/TableSection';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal as ModalAnt } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

const mockData = [
    {
        id: '',
        link: { link: ``, data: 'YYYY년' },
        shareMoney: { data: `000`, unit: `천원` },
        payMoney: { data: `000`, unit: `천원` },
        paymentDay: 'YYYY-MM-DD',
        participationClassification: '정회원',
        accountNumber: '00 구좌',
        inputDate: 'YYYY-MM-DD',
    },
];

const columns = [
    { key: 'link', label: '연도', width: 'w-full', className: 'text-center' },
    { key: 'shareMoney', label: '분담금액(천원)', width: 'w-full', className: 'text-right' },
    { key: 'payMoney', label: '납부금액(천원)', width: 'w-full', className: 'text-right' },
    { key: 'paymentDay', label: '회비납입일', width: 'w-full', className: 'text-center' },
    { key: 'participationClassification', label: '참가구분', width: 'w-full', className: 'text-center' },
    { key: 'accountNumber', label: '구좌수', width: 'w-full', className: 'text-center' },
    { key: 'inputDate', label: '입력일', width: 'w-full', className: 'text-center' },
];

type EditFormValues = {
    shortName: string; // 업체 축약명
    joinDate: Date | null; // 가입일
    shareAmt: string; // 분담금액
    contribAmt: string; // 출연금액
    payAmt: string; // 납입액
    accountCount: string; // 구좌수
};

type NewFormValues = {
    year: string;
    sharedAmt: string;
    payAmt: string;
    payDate: Date | null; // 회비납입일
    classification: string; // 참가구분
    accountAmt: string; // 구좌수
};

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['정회원', '준회원', '협력회원'];

export default function TableSection() {
    const router = useRouter();

    // 모달
    const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

    // 테이블 선택
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // RHF - 업체 배정 부담금 (수정용 폼)
    const {
        handleSubmit: handleSubmitEdit,
        control: controlEdit,
        reset: resetEdit,
        formState: { errors: editErrors },
    } = useForm<EditFormValues>({
        defaultValues: {
            shortName: '',
            joinDate: null,
            shareAmt: '',
            contribAmt: '',
            payAmt: '',
            accountCount: '',
        },
        mode: 'onSubmit',
    });

    // RHF - 신규입력 (저장용 폼)
    const {
        handleSubmit: handleSubmitNew,
        control: controlNew,
        reset: resetNew,
        formState: { errors: newErrors },
    } = useForm<NewFormValues>({
        defaultValues: {
            year: '',
            sharedAmt: '',
            payAmt: '',
            payDate: null,
            classification: '',
            accountAmt: '',
        },
        mode: 'onSubmit',
    });

    const usePath = usePathname();
    const participantId = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();
    const [messageApi, contextHolder] = message.useMessage();

    const dataFetchEnable = !!participantId && !isNaN(Number(participantId));
    const { data: historyData, isLoading: historyLoading } = useQuery({
        queryKey: ['contributions', 'history', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/contributions/${participantId}`, {
                params: {
                    limit: 1000,
                },
            });
            return data.result;
        },
        enabled: dataFetchEnable,
    });
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participation', 'detail', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    const { data: feeData } = useQuery({
        queryKey: ['participation', 'fee-detail', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/part_fee/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (!rawData) return;
        resetEdit({
            joinDate: dayjs(rawData.approveDate).toDate(),
        });
    }, [rawData, resetEdit]);

    const onOpenCertificateModal = () => setIsCertificateModalOpen(true);
    const onSendMail = () => {
        setIsCertificateModalOpen(false);
        setIsEmailModalOpen(true);
    };

    const onMoveList = () => router.back();

    const onSubmitEdit = (values: EditFormValues) => {
        ModalAnt.confirm({
            title: '수정',
            content: '업체 배정 분담금을 수정 하시겠습니까?',
            onOk: async () => {
                const submitData = {
                    ...values,
                    id: participantId,
                    companyShortName: values.shortName,
                    contributionAmount: values.shareAmt,
                    contributedAmount: values.contribAmt,
                    paidAmount: values.payAmt,
                    numberOfShares: values.accountCount,
                    joinDate: dayjs(values.joinDate).format('YYYY-MM-DD'),
                };
                //TODO: 수정 API 호출
                console.log('EDIT SUBMIT =>', submitData);
                // alert('수정되었습니다. (샘플)');
                const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/${participantId}/fee`;
                messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                try {
                    await axios.post(apiUrl, submitData);
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                } catch (error) {
                    messageApi.open({
                        type: 'error',
                        content: '처리 중 오류가 발생했습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                }
            },
            okText: '수정',
            cancelText: '취소',
        });
    };

    const onSubmitNew = (values: NewFormValues) => {
        ModalAnt.confirm({
            title: '저장',
            content: '저장 하시겠습니까?',
            onOk: async () => {
                const submitData = {
                    // ...values,
                    id: participantId,
                    contributionAmount: values.sharedAmt,
                    contributedAmount: values.payAmt,
                    participationType: OPT_PARTICIPATION.find((item) => item.label === values.classification)?.value,
                    numOfShare: values.accountAmt,
                    paidDate: dayjs(values.payDate).format('YYYY-MM-DD'),
                };
                // TODO: 신규 저장 API 호출
                console.log('NEW SUBMIT =>', submitData);
                const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/contribution/${participantId}`;
                messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                try {
                    await axios.post(apiUrl, submitData);
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            // @ts-ignore
                            queryClient.invalidateQueries(['contributions']);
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
                // onOpenCertificateModal();
            },
            okText: '저장',
            cancelText: '취소',
        });
    };

    const onResetNew = () => resetNew();

    const TableTitle = (title: string) => <p className="mb-[11px] mt-[20px] text-[18px] font-semibold text-[#131416]">{title}</p>;

    const labelHandler = (label: string, currentValue?: string) => {
        return `${!currentValue ? label : currentValue}`;
    };

    const listData = useMemo(() => {
        if (!historyData) return mockData;
        return historyData.history.map((item) => {
            return {
                link: { link: ``, data: `${dayjs(item.year).year()}년` },
                shareMoney: { data: item.contributionAmount.toLocaleString(), unit: `천원` },
                payMoney: { data: item.contributedAmount.toLocaleString(), unit: `천원` },
                paymentDay: item.paidDate,
                participationClassification: item.participationType,
                accountNumber: item.numOfShare,
                inputDate: 'YYYY-MM-DD',
            };
        });
    }, [historyData]);

    if (historyLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <p className="text-[24px] font-semibold text-[#131416]">회원사 관리</p>
            {contextHolder}
            {/* === 업체 배정 부담금 (수정) : 별도 form === */}
            {TableTitle('업체 배정 부담금')}
            <form onSubmit={handleSubmitEdit(onSubmitEdit)} className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="업체 축약명" />
                    <div className="p-2.5">
                        <Controller
                            name="shortName"
                            control={controlEdit}
                            rules={{ required: '업체 축약명을 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="010-1111-1111" className="h-[44px]" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        {editErrors.shortName && <p className="mt-1 text-sm text-red-500">{editErrors.shortName.message}</p>}
                    </div>

                    <TitleCell title="가입일" />
                    <div className="w-full p-2.5">
                        <Controller
                            name="joinDate"
                            control={controlEdit}
                            rules={{ required: '가입일을 선택해 주세요.' }}
                            render={({ field }) => <ControlDatePicker width={'w-[540px]'} selected={field.value ?? undefined} onSelect={(date) => field.onChange(date)} />}
                        />
                        {editErrors.joinDate && <p className="mt-1 text-sm text-red-500">{editErrors.joinDate.message as string}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="분담금액" />
                    <div className="flex items-center p-2.5">
                        <Controller
                            name="shareAmt"
                            control={controlEdit}
                            rules={{ required: '분담금액을 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="flex-1" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        <span className="ml-2">천원</span>
                    </div>

                    <TitleCell title="출연금액" />
                    <div className="flex items-center p-2.5">
                        <Controller
                            name="contribAmt"
                            control={controlEdit}
                            rules={{ required: '출연금액을 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="flex-1" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        <span className="ml-2">천원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="납입액" />
                    <div className="flex items-center p-2.5">
                        <Controller
                            name="payAmt"
                            control={controlEdit}
                            rules={{ required: '납입액을 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="flex-1" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        <span className="ml-2">천원</span>
                    </div>

                    <TitleCell title="구좌수" />
                    <div className="flex items-center p-2.5">
                        <Controller
                            name="accountCount"
                            control={controlEdit}
                            rules={{ required: '구좌수를 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="flex-1" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        <span className="ml-2">구좌</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="업체명" />
                    <div className="flex items-center p-2.5">
                        <Content text={rawData.korName} />
                    </div>
                </div>

                <div className="mt-[20px] flex justify-end">
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" type="submit">
                        수정
                    </Button>
                </div>
            </form>

            {/* === 신규입력 (저장) : 별도 form === */}
            {TableTitle('납입추가')}
            <form onSubmit={handleSubmitNew(onSubmitNew)} className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연도" />
                    <div className="p-2.5">
                        <Controller
                            name="year"
                            control={controlNew}
                            rules={{
                                required: '연도를 입력해 주세요.',
                                pattern: { value: /^\d{4}$/, message: '연도는 4자리 숫자입니다.' },
                            }}
                            render={({ field }) => <Input placeholder="010-1111-1111" className="h-[44px]" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        {newErrors.year && <p className="mt-1 text-sm text-red-500">{newErrors.year.message}</p>}
                    </div>

                    <TitleCell title="분담금액(천원)" />
                    <div className="p-2.5">
                        <Controller
                            name="sharedAmt"
                            control={controlNew}
                            rules={{ required: '분담금액을 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="h-[44px]" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        {newErrors.sharedAmt && <p className="mt-1 text-sm text-red-500">{newErrors.sharedAmt.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="납부금액(천원)" />
                    <div className="p-2.5">
                        <Controller
                            name="payAmt"
                            control={controlNew}
                            rules={{ required: '납부금액을 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="h-[44px]" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        {newErrors.payAmt && <p className="mt-1 text-sm text-red-500">{newErrors.payAmt.message}</p>}
                    </div>

                    <TitleCell title="회비납입일" />
                    <div className="w-full p-2.5">
                        <Controller
                            name="payDate"
                            control={controlNew}
                            rules={{ required: '회비납입일을 선택해 주세요.' }}
                            render={({ field }) => <ControlDatePicker width={'w-[540px]'} selected={field.value ?? undefined} onSelect={(date) => field.onChange(date)} />}
                        />
                        {newErrors.payDate && <p className="mt-1 text-sm text-red-500">{newErrors.payDate.message as string}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="참가구분" />
                    <div className="grid h-[64px] w-[263.75px] grid-cols-[1fr] p-2.5">
                        <Controller
                            name="classification"
                            control={controlNew}
                            rules={{ required: '참가구분을 선택해 주세요.' }}
                            render={({ field }) => (
                                <Dropdown
                                    label={labelHandler('선택', field.value)}
                                    items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                                    currentValue={field.value ?? ''}
                                    onChangeValue={(val) => field.onChange(val)}
                                />
                            )}
                        />
                        {newErrors.classification && <p className="mt-1 text-sm text-red-500">{newErrors.classification.message as string}</p>}
                    </div>

                    <TitleCell title="구좌수" />
                    <div className="flex items-center p-2.5">
                        <Controller
                            name="accountAmt"
                            control={controlNew}
                            rules={{ required: '구좌수를 입력해 주세요.' }}
                            render={({ field }) => <Input placeholder="0,000" className="flex-1" value={field.value ?? ''} onChange={(e) => field.onChange(e.currentTarget.value)} />}
                        />
                        <span className="ml-2">구좌</span>
                        {newErrors.accountAmt && <p className="ml-3 text-sm text-red-500">{newErrors.accountAmt.message}</p>}
                    </div>
                </div>

                <div className="mt-[20px] flex justify-end gap-[12px]">
                    <Button width="w-[140px]" fontWeight="bold" variant="default" type="submit">
                        저장
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" type="button" onClick={onResetNew}>
                        초기화
                    </Button>
                </div>
            </form>

            {/* === 분담금 납부 내역 테이블 === */}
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
                        {listData.map((data, idx) => (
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

            {/* === 모달 === */}
            {isCertificateModalOpen && (
                <Modal width="w/[1268px]" onClose={() => setIsCertificateModalOpen(false)} title={'사업참가확인증'}>
                    <PaymentCertificateModal onSendMail={onSendMail} />
                </Modal>
            )}
            {isEmailModalOpen && (
                <Modal width="w/[1268px]" onClose={() => setIsEmailModalOpen(false)} title={'메일발송'}>
                    <EmailModal onGoBack={() => setIsEmailModalOpen(false)} />
                </Modal>
            )}
        </>
    );
}
