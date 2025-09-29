'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import Input from '@/components/ui/new-cms/Input';
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';

export default function SideTableSection() {
    const router = useRouter();
    const styles = { ctn: `w-full h-auto self-start bg-white p-5 rounded-[10px] shadow-lg` };
    const [formData, setFormData] = useState({
        name: `홍길동`,
        org: `DM사업부`,
        email: `email@email.com`,
        phone: `010-0000-0000`,
    });

    function handleChangeFormData(key: string, value: string) {
        setFormData((prev) => ({ ...prev, [key]: value }));
    }

    const TableSection = () => {
        const TABLE_DATA = [
            {
                title: { width: 'w-[200px]', title: `과제(초안)번호`, className: `font-semibold` },
                content: <DataContent>0000-0000-00</DataContent>,
            },
            {
                title: { width: 'w-[200px]', title: `의견항목`, className: `font-semibold` },
                content: <Input name="의견항목" value={''} />,
            },
            {
                title: { width: 'w-[200px]', title: `원안`, className: `font-semibold` },
                content: <Textarea height="h-[80px]" name="원안" />,
            },
            {
                title: { width: 'w-[200px]', title: `대안`, className: `font-semibold` },
                content: <Textarea height="h-[80px]" name="대안" />,
            },
            {
                title: { width: 'w-[200px]', title: `사유`, className: `font-semibold` },
                content: <Textarea height="h-[80px]" name="사유" />,
            },
            {
                title: { width: 'w-[200px] shrink-0 min-w-[200px]', title: `관련문서첨부`, className: `font-semibold` },
                content: (
                    <>
                        <SingleFileInput height="h-[44px]" />
                    </>
                ),
            },
            {
                title: { width: 'w-[200px]', title: `성명`, className: `font-semibold` },
                content: <Input name="성명" value={formData.name} onChange={(e) => handleChangeFormData('name', e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[200px]', title: `소속`, className: `font-semibold` },
                content: <Input name="소속" value={formData.org} onChange={(e) => handleChangeFormData('org', e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[200px]', title: `이메일`, className: `font-semibold` },
                content: <Input name="이메일" value={formData.email} onChange={(e) => handleChangeFormData('email', e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[200px]', title: `휴대전화`, className: `font-semibold` },
                content: <Input name="휴대전화" value={formData.phone} onChange={(e) => handleChangeFormData('phone', e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[200px]', title: `회사명`, className: `font-semibold` },
                content: <Input name="회사명" />,
            },
            {
                title: { width: 'w-[200px]', title: `대표자명`, className: `font-semibold` },
                content: <Input name="대표자명" />,
            },
        ];

        return <TitleLeftTable data={TABLE_DATA} variant="gray" className="h-auto" />;
    };

    const BottomSection = () => {
        const handleMoveBack = () => {
            router.back();
        };
        const handleSave = () => {
            if (window.confirm('저장 하시겠습니까?')) {
                //TODO: 입력된 데이터 저장 기능
            }
        };

        const styles = { ctn: `flex justify-center items-center gap-2.5 mt-[34px]` };
        return (
            <div className={cn(styles.ctn)}>
                <Button width="w-[108px]" fontWeight="bold" variant="default" onClick={handleMoveBack}>
                    이전
                </Button>

                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    저장
                </Button>
            </div>
        );
    };

    return (
        <div className={styles.ctn}>
            <SectionTitle>표준초안에 관한 의견서(개인 회사대표)</SectionTitle>
            <TableSection />
            <BottomSection />
        </div>
    );
}
