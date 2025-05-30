'use client';

import React from 'react';

import { useState } from 'react';

import TitleCell from '../table/tableB/TitleCell';
import Input from '../../common/form/Input';
import Label from '../../common/form/Label';
import Button from '../../common/form/Button';
import Checkbox from '../../common/form/Checkbox';
import Dropdown from '../../common/form/Dropdown';
import FileInput from '../../common/form/FileInput';
import DextEditor from '../../common/editor/DextEditor';

export default function EmailModal() {
    const [isChecked, setIsChecked] = useState(false);

    interface Recipient {
        name: string;
        email: string;
    }

    const MailRecipientSection = () => {
        const [name, setName] = useState('');
        const [email, setEmail] = useState('');
        const [recipients, setRecipients] = useState<Recipient[]>([]);
        const [finalRecipients, setFinalRecipients] = useState<Recipient[]>([]);
        const [isChecked, setIsChecked] = useState(false);

        const handleAddRecipient = () => {
            if (!name || !email) return;
            setRecipients((prev) => [...prev, { name, email }]);
            setName('');
            setEmail('');
        };

        const handleConfirmRecipients = () => {
            setFinalRecipients([...recipients]);
        };

        return (
            <div className="grid grid-cols-[auto_auto_auto] items-center gap-2 p-2.5">
                {/* 좌측 입력 영역 */}
                <div className="flex w-[500px] flex-col justify-center gap-3 self-stretch bg-[#f4f5f6] p-3.5">
                    {/* 입력된 수신자 리스트 */}
                    <div className="h-[128px] rounded-md border bg-white p-3">
                        {recipients.map((recipient, index) => (
                            <div key={index} className="py-1 text-sm">
                                {recipient.name} {recipient.email}
                            </div>
                        ))}
                    </div>

                    {/* 입력 폼 */}
                    <div className="flex items-center gap-2.5 self-stretch">
                        <Label text="성명" className="whitespace-nowrap" />
                        <Input placeholder="입력" className="h-9" width="w-[119px]" value={name} onChange={(e) => setName(e.target.value)} />
                        <Label text="E-mail" className="whitespace-nowrap" />
                        <Input placeholder="입력" className="h-9" width="w-[168px]" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <Button onClick={handleAddRecipient} text="추가" color="text-[#fff]" bg="bg-[#052561]" width="w-[74px]" height="h-[40px]" />
                    </div>
                </div>

                {/* 중간 버튼 */}
                <Button onClick={handleConfirmRecipients} text="추가" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[70px]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />

                {/* 우측 렌더링 영역 */}
                <div className="flex w-[500px] flex-col gap-2.5 self-stretch bg-[#ecf2fe] p-3.5">
                    <div className="flex grow gap-2.5 self-stretch rounded-[5px] border border-solid border-[#cdd1d0] bg-white p-[20px]">
                        {finalRecipients.map((recipient, index) => (
                            <p className="text-[15px] font-medium leading-[10%] text-[#1e2124]" key={index}>
                                {recipient.name} {recipient.email}
                            </p>
                        ))}
                    </div>
                    {/* 체크박스 */}
                    <Checkbox label="개별 발송" isChecked={isChecked} setIsChecked={setIsChecked} />
                </div>
            </div>
        );
    };

    return (
        <div className=" border-t border-[#1e2124]">
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="발신인" />
                <div className="grid grid-cols-[1fr] items-center gap-2 p-2.5">
                    <Input placeholder="입력" className="h-9" />
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="수신인" />

                <MailRecipientSection />
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="제목" />
                <div className="flex gap-2 p-2.5">
                    <Dropdown
                        width="w-[234px]"
                        height="h-[40px]"
                        selectOptions={[
                            { value: 'option0', label: '직접입력' },
                            { value: 'option1', label: '분담금 납입완료' },
                            { value: 'option2', label: '투표권상실 예고' },
                            { value: 'option3', label: '투표권상실 처리 완료' },
                            { value: 'option4', label: '반려' },
                            { value: 'option5', label: '회원사' },
                        ]}
                        defaultSelectValue="direct"
                        onSelectChange={(val) => console.log('Selected:', val)}
                    />

                    <Input placeholder="입력" className="flex-1" />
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
                <div className="flex w-full items-center p-2.5">
                    <FileInput />
                </div>
            </div>

            <div className="flex justify-center gap-2 p-2.5">
                <Button text="뒤로" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />
                <Button text="보내기" color="text-[#fff]" bg="bg-[#052561]" width="w-[108px]" height="h-[44px]" />
                <Button text="다시쓰기" color="text-[#256ef4]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#256ef4]" />
            </div>
        </div>
    );
}
