'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import AdminSearchModalContent from './AdminSearchModalContent';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const receiveRadioItems = ['예', '아니오'];

const FormSection = ({ children }: Props) => {
    const [receiveRadioItem, setReceiveRadioItem] = useState('');
    const [isAdminSearchModalOpen, setIsAdminSearchModalOpen] = useState(false);
    const [adminInfo, setAdminInfo] = useState({
        name: '',
        id: '',
        email: '',
        phone: '',
    });
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="이름">
                <Input name="name" value={adminInfo.name} className="w-[520px] cursor-pointer" onClick={() => setIsAdminSearchModalOpen(true)} />
            </FormField>

            <FormField label="아이디">
                <Input name="name" value={adminInfo.id} className="w-[520px] cursor-pointer" onClick={() => setIsAdminSearchModalOpen(true)} />
            </FormField>

            <FormField label="이메일">
                <Input name="name" value={adminInfo.email} className="w-[520px] cursor-pointer" onClick={() => setIsAdminSearchModalOpen(true)} />
            </FormField>

            <FormField label="전화번호">
                <Input name="name" value={adminInfo.phone} className="w-[520px] cursor-pointer" onClick={() => setIsAdminSearchModalOpen(true)} />
            </FormField>

            <FormField label="수신여부">
                <RadioBox name="receive" datas={receiveRadioItems} checkedValue={receiveRadioItem} onChange={(e) => setReceiveRadioItem(e.target.value)} />
            </FormField>

            {children}
            <AdminSearchModalContent isOpen={isAdminSearchModalOpen} onClose={() => setIsAdminSearchModalOpen(false)} setAdminInfo={setAdminInfo} />
        </form>
    );
};

export default FormSection;
