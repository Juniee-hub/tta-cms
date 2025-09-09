'use client';

import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import { DatePicker, Input, message, Modal, Select } from 'antd';
import locale from 'antd/es/date-picker/locale/ko_KR';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import Content from '../table/tableC/Content';
import TitleCellD from '../table/tableD/TitleCellD';
import './EditModal.css';

interface Props {
    onClose: () => void;
    onSendMail: () => void;
    companyName?: string;
    partId: string;
}

type FormValues = {
    vote: string;
    fee: string;
    qualification: string;
    withdrawal: string;
    expulsion: string;
    date: Dayjs | null;
    mail: string;
    description: string;
};

type ActiveField = 'vote' | 'fee' | 'qualification' | 'withdrawal' | 'expulsion';

const ITEMS_VOTE = ['투표권 있음', '투표권 상실'];
const ITEMS_FEE = ['유예신청안함', '유예신청'];
const ITEMS_QUALIFICATION = ['자격있음', '자격정지'];
const ITEMS_WITHDRAWAL = ['미적용', '적용'];
const ITEMS_EXPULSION = ['미적용', '적용'];
const ITEMS_MAIL = ['미발송', '발송'];

const toOptions = (arr: string[]) => arr.map((v) => ({ label: v, value: v }));

const FIELD_LABEL: Record<ActiveField, string> = {
    vote: '투표권',
    fee: '분담금 납부 유예신청',
    qualification: '자격',
    withdrawal: '탈퇴',
    expulsion: '제명',
};

const FIELD_OPTIONS: Record<ActiveField, string[]> = {
    vote: ITEMS_VOTE,
    fee: ITEMS_FEE,
    qualification: ITEMS_QUALIFICATION,
    withdrawal: ITEMS_WITHDRAWAL,
    expulsion: ITEMS_EXPULSION,
};
const TRANS_VOTE = {
    '투표권 있음': 'APPROVE',
    '투표권 상실': 'NO_VOTING_RIGHT',
};
const TRANS_FEE = {
    유예신청안함: 'APPROVE',
    유예신청: 'DEFERRED',
};
const TRANS_QUALIFICATION = {
    자격있음: 'APPROVE',
    자격정지: 'SUSPENDED',
};
const TRANS_WITHDRAWAL = {
    적용: 'WITHDRAWN',
    미적용: 'APPROVE',
};
const TRANS_EXPULSION = {
    적용: 'EXPELLED',
    미적용: 'APPROVE',
};
const FIELD_TRANSLATE: Record<ActiveField, Record<string, string>> = {
    vote: TRANS_VOTE,
    fee: TRANS_FEE,
    qualification: TRANS_QUALIFICATION,
    withdrawal: TRANS_WITHDRAWAL,
    expulsion: TRANS_EXPULSION,
};

const EDITABLE_KEYS: ActiveField[] = ['vote', 'fee', 'qualification', 'withdrawal', 'expulsion'];

const EditModal = ({ onClose, onSendMail, companyName, partId }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();

    const { control, handleSubmit, reset, setValue, getValues } = useForm<FormValues>({
        defaultValues: {
            vote: '',
            fee: '',
            qualification: '',
            withdrawal: '',
            expulsion: '',
            date: dayjs(),
            mail: '',
            description: '',
        },
    });

    // 어떤 항목을 수정할지 선택
    const [activeField, setActiveField] = useState<ActiveField | null>(null);

    useEffect(() => {
        const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onEsc);
        return () => window.removeEventListener('keydown', onEsc);
    }, [onClose]);

    // 선택한 항목이 바뀌면 나머지 값은 비움 (한 가지만 입력 가능)
    useEffect(() => {
        EDITABLE_KEYS.forEach((k) => {
            if (activeField !== k) {
                setValue(k, '');
            }
        });
    }, [activeField, setValue]);

    const onSubmit = (values: FormValues) => {
        if (!activeField) {
            messageApi.error('변경할 항목을 선택해 주세요.');
            return;
        }
        const selectedValue = values[activeField];
        if (!selectedValue) {
            messageApi.error('선택한 항목의 값을 입력/선택해 주세요.');
            return;
        }

        const payload: Record<string, string | null | boolean> = {
            [activeField]: selectedValue,
            date: values.date ? values.date.format('YYYY-MM-DD') : null,
            status: FIELD_TRANSLATE[activeField][selectedValue],
            description: values.description,
            isSentMail: values.mail === '발송',
        };
        // return; // 디버그 용: 실제 저장 막고 싶으면 주석 해제

        Modal.confirm({
            title: '저장',
            content: '저장 하시겠습니까?',
            okText: '확인',
            cancelText: '취소',
            onOk: async () => {
                messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-status/${partId}`;
                try {
                    await axios.post(apiUrl, payload);
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            // @ts-ignore
                            queryClient.invalidateQueries(['participation-status']);
                        },
                    });

                    if (getValues('mail') === '발송') {
                        onSendMail();
                    }
                } catch (error) {
                    messageApi.open({
                        type: 'error',
                        content: '처리 중 오류가 발생했습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                }
            },
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <div className="border-t border-solid border-[#cdd1d0]">
                {/* 업체명 */}
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="업체명" />
                    <div className="flex h-[60px] grow items-center self-stretch bg-white p-2.5">
                        <Content text={`‘${companyName}’`} />
                    </div>
                </div>

                {/* 변경 항목 (하나만 선택) */}
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="변경 항목" />
                    <div className="flex h-[60px] w-[490px] grow items-center self-stretch bg-white p-2.5">
                        <Select<ActiveField>
                            className="h-[44px] w-full"
                            placeholder="항목을 선택하세요"
                            value={activeField ?? undefined}
                            onChange={(v) => {
                                setActiveField(v ?? null);

                                // 선택 시 폼의 나머지 값 전체 초기화
                                reset({
                                    vote: '',
                                    fee: '',
                                    qualification: '',
                                    withdrawal: '',
                                    expulsion: '',
                                });
                            }}
                            options={EDITABLE_KEYS.map((k) => ({ label: FIELD_LABEL[k], value: k }))}
                            allowClear
                            getPopupContainer={(t) => t?.parentElement || document.body}
                        />
                    </div>
                </div>

                {/* 선택된 항목만 렌더링 */}
                {activeField && (
                    <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                        <TitleCellD title={FIELD_LABEL[activeField]} />
                        <div className="flex h-[60px] w-[490px] grow items-center self-stretch bg-white p-2.5">
                            <Controller
                                name={activeField}
                                control={control}
                                rules={{ required: '값을 선택해 주세요.' }}
                                render={({ field, fieldState }) => (
                                    <div className="flex w-full">
                                        <Select
                                            className="h-[44px] w-full"
                                            placeholder="선택"
                                            options={toOptions(FIELD_OPTIONS[activeField])}
                                            value={field.value || undefined}
                                            onChange={(v) => {
                                                field.onChange(v ?? '');
                                                // Clear other fields
                                            }}
                                            allowClear
                                            getPopupContainer={(t) => t?.parentElement || document.body}
                                        />
                                        {fieldState.error && <div className="ml-2 flex items-center text-xs text-red-500">{fieldState.error.message}</div>}
                                    </div>
                                )}
                            />
                        </div>
                    </div>
                )}

                {/* 날짜 (항상 표시) */}
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="날짜" />
                    <div className="flex h-[60px] grow items-center self-stretch bg-white p-2.5">
                        <Controller
                            name="date"
                            control={control}
                            rules={{ required: '날짜를 선택해 주세요.' }}
                            render={({ field, fieldState }) => (
                                <div className={'flex'}>
                                    <DatePicker
                                        className="h-[44px] w-[470px]"
                                        format="YYYY-MM-DD"
                                        value={field.value}
                                        onChange={(d) => field.onChange(d ?? null)}
                                        locale={locale}
                                        getPopupContainer={(t) => t?.parentElement || document.body}
                                    />
                                    {fieldState.error && <div className="ml-2 flex items-center text-xs text-red-500">{fieldState.error.message}</div>}
                                </div>
                            )}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="설명" />
                    <div className="flex h-[60px] grow items-center self-stretch bg-white p-2.5">
                        <Controller
                            name="description"
                            control={control}
                            rules={{ required: '설명을 입력해 주세요.' }}
                            render={({ field, fieldState }) => (
                                <div className={'flex'}>
                                    <Input.TextArea {...field} className="h-[44px] w-[470px]" style={{ resize: 'none' }} />
                                    {fieldState.error && <div className="ml-2 flex items-center text-xs text-red-500">{fieldState.error.message}</div>}
                                </div>
                            )}
                        />
                    </div>
                </div>

                {/* 메일 발송 (항상 표시) */}
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="메일 발송" />
                    <div className="flex h-[60px] w-[490px] grow items-center self-stretch bg-white p-2.5">
                        <Controller
                            name="mail"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    className="h-[44px] w-full"
                                    placeholder="선택"
                                    options={toOptions(ITEMS_MAIL)}
                                    value={field.value || undefined}
                                    onChange={(v) => field.onChange(v ?? '')}
                                    allowClear
                                    getPopupContainer={(t) => t?.parentElement || document.body}
                                />
                            )}
                        />
                    </div>
                </div>
            </div>

            {/* 하단 버튼 */}
            <div className="mt-[24px] flex items-center justify-center gap-2.5 self-stretch">
                <Button width="w-[140px]" fontWeight="bold" variant="default" type="button" onClick={onClose}>
                    닫기
                </Button>
                <Button
                    width="w-[140px]"
                    fontWeight="bold"
                    variant="blue"
                    type="button"
                    onClick={() => {
                        reset();
                        setActiveField(null);
                    }}
                >
                    초기화
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" type="submit">
                    저장
                </Button>
            </div>
        </form>
    );
};

export default EditModal;
