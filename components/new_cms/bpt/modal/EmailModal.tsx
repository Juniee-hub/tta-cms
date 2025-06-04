'use client';

import React from 'react';

import { useState } from 'react';

import TitleCell from '../table/tableB/TitleCell';
import Input from '../../common/form/Input';
import Button from '../../common/form/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import ControlFileInput from '../../common/form/ControlFileInput';
import DextEditor from '../../common/editor/DextEditor';
import MailRecipientSection from './MailRecipientSection';
import { MailRecipient } from './MailRecipientSection';
import { FileItem } from '../../common/form/ControlFileInput';

interface Props {
    onGoBack: () => void;
}

export interface FormData {
    mailSender: string;
    mailRecipient: { list: MailRecipient[]; confirmed: MailRecipient[]; isChecked: boolean };
    titleCategory: string;
    titleText: string;
    content: string;
    file: FileItem[] | null;
}

export default function EmailModal({ onGoBack }: Props) {
    const [formData, setFormData] = useState<FormData>({
        mailSender: '',
        mailRecipient: { list: [], confirmed: [], isChecked: false },
        titleCategory: '직접 입력',
        titleText: '',
        content: '',
        file: [{ id: 1, file: null }],
    });

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const onReset = () => {
        setFormData({
            mailSender: '',
            mailRecipient: { list: [], confirmed: [], isChecked: false },
            titleCategory: '직접 입력',
            titleText: '',
            content: '',
            file: [{ id: 1, file: null }],
        });
    };

    const onChangeFormData = <T extends keyof FormData>(key: T, value: FormData[T]) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSendMail = () => {
        const isConfirmed = window.confirm('메일을 발송하시겠습니까?');
        if (isConfirmed) {
            //TODO: 메일 발송 이벤트 추가
        }
    };

    const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['직접 입력', '분담금 납입완료', '투표권상실 예고', '투표권상실 처리 완료', '반려', '회원사'];

    return (
        <div className=" border-t border-[#1e2124]">
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="발신인" />
                <div className="grid grid-cols-[1fr] items-center gap-2 p-2.5">
                    <Input placeholder="입력" className="h-9" value={formData.mailSender} onChange={(e) => onChangeFormData('mailSender', e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="수신인" />
                <MailRecipientSection recipient={formData.mailRecipient} setRecipient={(val) => onChangeFormData('mailRecipient', val)} />
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="제목" />
                <div className="grid grid-cols-[234px_1fr] gap-2 p-2.5">
                    <Dropdown
                        label={labelHandler('직접 입력', formData.titleCategory)}
                        items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                        currentValue={formData.titleCategory}
                        onChangeValue={(val) => onChangeFormData('titleCategory', val)}
                    />
                    <Input placeholder="입력" className="flex-1" value={formData.titleText} onChange={(e) => onChangeFormData('titleText', e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="내용" />
                <div className="flex h-[288px] grow flex-col items-end justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <DextEditor />
                    <div className="flex w-[100%] justify-end">
                        <Button text="미리보기" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[auto]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="첨부파일" />
                <div className="flex items-center p-2.5">
                    <ControlFileInput files={formData.file ?? []} setFiles={(newFiles) => onChangeFormData('file', newFiles)} />
                </div>
            </div>

            <div className="flex justify-center gap-2 p-2.5">
                <Button onClick={onGoBack} text="뒤로" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />
                <Button onClick={onSendMail} text="보내기" color="text-[#fff]" bg="bg-[#052561]" width="w-[108px]" height="h-[44px]" />
                <Button onClick={onReset} text="다시쓰기" color="text-[#256ef4]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#256ef4]" />
            </div>
        </div>
    );
}
