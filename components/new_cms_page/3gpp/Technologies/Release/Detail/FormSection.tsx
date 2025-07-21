'use client';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { uniqId } from '@/lib/functions';
import { DEXT5Editor } from 'dext5editor-react';
import { useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

const FormSection = ({ children }: Props) => {
    const { handleSubmit, control, register, setValue, getValues } = useForm({
        defaultValues: {
            title: '',
            content: '',
        },
    });

    const editorIdRef = useRef(`dext5-editor_${uniqId()}`);

    const onSubmit = (data: any) => {
        // 1. DEXT5Editor의 값 수동으로 가져오기
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);

        // 2. 수동으로 값 반영
        data.content = editorValue;
        const submitData = { ...data, content: editorValue };
        console.log('제출할 데이터:', submitData);

        //TODO: data Submit
    };

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            <FormField label="제목">
                <Controller name="title" control={control} render={({ field }) => <Input {...field} name="title" placeholder="제목 입력란입니다." />} />
            </FormField>

            <FormField label="내용">
                <div className="w-full">
                    <Controller
                        name="content"
                        control={control}
                        render={({ field }) => (
                            <DEXT5Editor
                                id={editorIdRef.current}
                                className="w-full"
                                initData={field.value}
                                config={config}
                                readOnly={false}
                                onChange={(value: string) => {
                                    field.onChange(value);
                                }}
                            />
                        )}
                    />
                </div>
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
