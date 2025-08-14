'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Button from '@/components/ui/new-cms/Button';
import SearchCodeGroupModalContent from './SearchCodeGroupModalContent';

const CodeManagementCodeSubDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';
    const [isSearchCodeGroupModalOpen, setIsSearchCodeGroupModalOpen] = useState(false);
    const [codeName, setCodeName] = useState('');

    const [radioItems, setRadioItems] = useState({
        state: '',
    });
    const stateRadioItems = ['사용', '미사용'];

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="코드그룹명">
                    <div className="flex w-full items-center gap-[10px]">
                        <Input name="name" disabled value={codeName} />
                        <Button width="w-[86px]" fontWeight="bold" variant="navy" onClick={() => setIsSearchCodeGroupModalOpen(true)}>
                            검색
                        </Button>
                    </div>
                </FormField>
                <FormField label="코드상세명">
                    <Input name="codeDetailName" placeholder="코드상세명 입력란입니다." />
                </FormField>
                <FormField label="사용여부">
                    <RadioBox name="state" datas={stateRadioItems} checkedValue={radioItems.state} onChange={(e) => setRadioItems({ ...radioItems, state: e.target.value })} />
                </FormField>
                {!isCreate && (
                    <FormField label="등록일">
                        <p className="p-[10px]">YYYY-MM-DD HH:MM:SS</p>
                    </FormField>
                )}
            </form>

            <BottomSection isCreate={isCreate} />
            <SearchCodeGroupModalContent isOpen={isSearchCodeGroupModalOpen} onClose={() => setIsSearchCodeGroupModalOpen(false)} setCodeName={setCodeName} />
        </>
    );
};

export default CodeManagementCodeSubDetail;
