'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Select } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
    state?: string;
}

type FormValues = {
    bigCategory?: string; // 대분류 코드
    title: string; // 코드명
    use_yn: '사용' | '미사용'; // 사용여부
};

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const { id } = useParams<{ id?: string }>();
    const router = useRouter();

    // 대분류 옵션 조회
    const { data: bigCategory, isLoading: isBigLoading } = useQuery({
        queryKey: ['termStatus', 'bigCategory'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/bigCategory`);
            return data.result.items as Array<{ code: string; codeName: string }>;
        },
        select: (items) => items.map(({ codeName, code }) => ({ label: codeName, value: code })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const { data } = useQuery({
        queryKey: ['termState', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/common/codeDetailes`, {
                params: {
                    cd: id,
                },
            });
            return data.result;
        },
        enabled: !!id,
    });

    // RHF 세팅
    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting, isDirty },
        reset,
    } = useForm<FormValues>({
        mode: 'onSubmit',
        defaultValues: {
            bigCategory: undefined, // allowClear 대응
            title: '',
            use_yn: '사용',
        },
    });

    // 초기값 세팅
    useEffect(() => {
        if (data) {
            reset({
                bigCategory: String(data.upCd),
                title: data.cdNm,
                use_yn: data.isUse === 'Y' ? '사용' : '미사용',
            });
        }
    }, [data, reset]);

    // 제출
    const onSubmit = async (values: FormValues) => {
        const fd = new FormData();
        //@ts-ignore
        fd.append('upCd', values.bigCategory);
        fd.append('cdNm', values.title);
        if (!!id) {
            fd.append('cd', id);
        }
        fd.append('isUse', values.use_yn === '사용' ? 'Y' : 'N');

        const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/${data?.cd ? 'smallCategoryUpdate' : 'smallCategoryCreate'}`;

        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });

        try {
            await axios.post(apiUrl, fd, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termSubCategory'] });
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    if (isBigLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            {/* 대분류 */}
            <FormField label="대분류">
                <Controller
                    name="bigCategory"
                    control={control}
                    render={({ field }) => (
                        <Select
                            className="h-[44px] w-[180px]"
                            allowClear
                            placeholder="대분류를 선택합니다"
                            options={bigCategory}
                            value={field.value}
                            onChange={(v) => field.onChange(v)} // allowClear 시 v = undefined
                            onBlur={field.onBlur}
                        />
                    )}
                />
            </FormField>

            {/* 코드명 (필수) */}
            <FormField label="코드명" isRequired>
                <Controller
                    name="title"
                    control={control}
                    rules={{ required: '코드명을 입력해주세요.' }}
                    render={({ field }) => (
                        <div className="flex flex-col">
                            <Input {...field} name="title" placeholder="코드명 입력란입니다." className="w-[520px]" />
                            {errors.title && <span className="mt-1 text-xs text-red-500">{errors.title.message}</span>}
                        </div>
                    )}
                />
            </FormField>

            {/* 사용여부 */}
            <FormField label="사용여부">
                <Controller
                    name="use_yn"
                    control={control}
                    render={({ field }) => (
                        <RadioBox
                            name={field.name}
                            datas={['사용', '미사용']}
                            checkedValue={field.value}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(e.target.value as '사용' | '미사용')}
                        />
                    )}
                />
            </FormField>

            {children}

            {/* 제출/초기화 버튼 예시가 필요하면 아래 주석 해제 */}
            {/* <div className="mt-6 flex w-full gap-2">
        <button
          type="submit"
          className="rounded bg-[#052561] px-4 py-2 text-white disabled:opacity-60"
          disabled={isSubmitting}
        >
          저장
        </button>
        <button
          type="button"
          className="rounded border px-4 py-2"
          onClick={() => reset()}
          disabled={isSubmitting || !isDirty}
        >
          초기화
        </button>
      </div> */}
        </form>
    );
};

export default FormSection;
