'use client';
import { TitleLeftTable, DataContent } from '@/components/new_cms/stc/table';
import { RadioInput, SingleFileInput } from '@/components/new_cms/stc/input';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import { useState } from 'react';

interface FormType {
    title: string
    name: string
    fileName?: string
    displayYn: 'Y' | 'N'
    topYn: 'Y' | 'N'
    peCode: string
    file?: File
}

export default function TableSection() {
    const router = useRouter();

    const [formData, setFormData] = useState<FormType>({
        title: '',
        name: '',
        displayYn: 'Y',
        topYn: 'Y',
        peCode: ''
    });

    const queryClient = useQueryClient();

    const { mutateAsync: registerDocumentForm } = useMutation({
        mutationFn: async (data: any) => {
            const formData = new FormData();

            // relateFormDtl에 파일명 정보 포함
            const relateFormDtlData: any = {
                ...data,
                actMode: 'insert'
            };

            // 파일명이 있으면 포함
            if (data.fileName) {
                relateFormDtlData.fileName = data.fileName;
            }

            formData.append('relateFormDtl', JSON.stringify(relateFormDtlData));

            if (data.file) {
                formData.append('file', data.file);
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/save`;
            const response = await axios.post(apiUrl, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            return response.data;
        }
    });

    function onClickListButton() {
        router.push('/apps/STC/dataYard/documentForm');
    }

    async function onClickRegisterButton() {
        if (window.confirm('등록 하시겠습니까?')) {
            try {
                const response = await registerDocumentForm({
                    ...formData,
                })

                await queryClient.invalidateQueries({
                    queryKey: ['relate-form', 'list']
                })

                alert(response.header.message)

                router.push('/apps/STC/dataYard/documentForm');
            } catch (error) {
                alert('등록에 실패했습니다.')
            }
        }
    }


    const onValueChange = (key: string, value: string | File) => {
        if (value === null || value === undefined) return;

        setFormData((prev) => ({
            ...prev,
            [key]: value
        }))
    }

    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `등록일`, className: `font-semibold` },
            content: <DataContent>{dayjs().format('YYYY-MM-DD')}</DataContent>,
        },
        {
            // maxLength={100}
            title: { width: 'w-[210px]', title: `제목`, className: `font-semibold`, isRedSub: true },
            content: <Input name="제목" value={formData.title}
                onChange={(e) => onValueChange('title', e.currentTarget.value)}
            />,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `표출 여부`,
                className: `font-semibold`,
                isRedSub: true,
            },
            content: (
                <>
                    <RadioInput
                        name="표출 여부"
                        options={[
                            { value: 'Y', label: '표출' },
                            { value: 'N', label: '미표출' },
                        ]}
                        defaultValue={
                            formData.displayYn
                        }
                        onChange={(value) => setFormData((prev) => ({ ...prev, displayYn: value as 'Y' | 'N' }))}
                    />
                </>
            ),
        },
        {
            title: {
                width: 'w-[210px]',
                title: `상단 고정`,
                className: `font-semibold`,
                isRedSub: true,
            },
            content: (
                <>
                    <RadioInput
                        name="상단 고정"
                        options={[
                            { value: 'Y', label: '고정' },
                            { value: 'N', label: '미고정' },
                        ]}
                        defaultValue={formData.topYn}
                        onChange={(value) => setFormData((prev) => ({ ...prev, topYn: value as 'Y' | 'N' }))}
                    />
                </>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `첨부파일`, className: `font-semibold` },
            content: <SingleFileInput file={formData.file} onFileChange={(file) => {
                onValueChange('file', file)
                onValueChange('fileName', file.name)
            }} height="h-[44px]" />,
        },
    ];

    return (<>
        <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" className="border-t-[1px] border-t-[#1e2124]" />

        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `between`,
                mt: `mt-0`,
                left: (
                    <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickListButton}>
                        목록
                    </Button>
                ),
                right: (
                    <>
                        <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onClickRegisterButton}>
                            등록
                        </Button>
                    </>
                ),
            }}
        />
    </>);
}
