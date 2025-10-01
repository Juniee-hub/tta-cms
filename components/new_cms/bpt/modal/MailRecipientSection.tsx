import React, { useState } from 'react';
import Button from '../../common/form/Button';

import Input from '../../common/form/Input';
import Label from '../../common/form/Label';
// import Checkbox from '../../common/form/Checkbox';
import { FormData } from './EmailModal';

interface Props {
    recipient: FormData['mailRecipient'];
    setRecipient: (recipient: FormData['mailRecipient']) => void;
}

export interface MailRecipient {
    name: string;
    email: string;
}

export interface MailRecipientSectionRef {
    reset: () => void;
}

const MailRecipientSection = ({ recipient, setRecipient }: Props) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleAdd = () => {
        if (!name || !email) return;
        setRecipient({
            ...recipient,
            list: [...recipient.list, { name, email }],
        });
        setName('');
        setEmail('');
    };

    const handleConfirm = () => {
        setRecipient({
            ...recipient,
            confirmed: [...recipient.list],
        });
    };

    const handleCheckbox = (checked: boolean) => {
        setRecipient({
            ...recipient,
            isChecked: checked,
        });
    };

    return (
        <div className="grid grid-cols-[auto_auto_auto] items-center gap-2 p-2.5">
            <div className="flex w-[500px] flex-col justify-center gap-3 self-stretch bg-[#f4f5f6] p-3.5">
                <div className="h-[128px] rounded-md border bg-white p-3">
                    {recipient.list.map((r, i) => (
                        <div key={i}>
                            {r.name} {r.email}
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-2.5 self-stretch">
                    <Label text="성명" className="whitespace-nowrap" />
                    <Input placeholder="입력" className="h-9" width="w-[119px]" value={name} onChange={(e) => setName(e.target.value)} />
                    <Label text="E-mail" className="whitespace-nowrap" />
                    <Input placeholder="입력" className="h-9" width="w-[168px]" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <Button onClick={handleAdd} text="추가" color="text-[#fff]" bg="bg-[#052561]" width="w-[74px]" height="h-[40px]" />
                </div>
            </div>
            <Button onClick={handleConfirm} text="추가" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[70px]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />
            <div className="flex w-[500px] flex-col gap-2.5 self-stretch bg-[#ecf2fe] p-3.5">
                <div className="flex grow gap-2.5 self-stretch rounded-[5px] border border-solid border-[#cdd1d0] bg-white p-[20px]">
                    {recipient.confirmed.map((recipient, index) => (
                        <p className="text-[15px] font-medium leading-[10%] text-[#1e2124]" key={index}>
                            {recipient.name} {recipient.email}
                        </p>
                    ))}
                </div>
                {/*<Checkbox*/}
                {/*    label="개별 발송"*/}
                {/*    isChecked={recipient.isChecked}*/}
                {/*    setIsChecked={() => {*/}
                {/*        handleCheckbox;*/}
                {/*    }}*/}
                {/*/>*/}
            </div>
        </div>
    );
};

export default MailRecipientSection;
