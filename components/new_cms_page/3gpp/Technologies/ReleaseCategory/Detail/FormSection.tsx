'use client';
import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Radio, Select } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

// 타입 정의
type FormValues = {
    isUsed: string;
    categoryName: string;
    content: string;
    releases: { release: string }[];
};
const { Option } = Select;
const mockReleases = ['Release15', 'Release16', 'Release17', 'Release18', 'Release50'];

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const releaseId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();
    const previousValuesRef = React.useRef<string[]>([]);
    const [isDropdownValid, setIsDropdownValid] = useState(false);
    const [deletedReleases, setDeletedReleases] = useState<string[]>([]);

    const {
        handleSubmit,
        control,
        register,
        setValue,
        getValues,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            isUsed: '',
            categoryName: '',
            content: '',
            releases: [{ release: '선택' }],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'releases',
    });

    //dropdown 조회
    const { data: dropDownData, isLoading: dropDownIsLoading } = useQuery({
        queryKey: ['releaseCategory', 'dropdown'],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/dropdown`);
                return await response.data.data.releaseList;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
    });

    // create,update 확인하여 react-query enable 처리
    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['releaseCategory', 'detail', releaseId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/categories/${releaseId}`);
                return await response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (!isLoading && rawData) {
            const transformedReleases = rawData.releaseList.map((item: any) => ({
                release: item.releaseId,
            }));

            reset({
                categoryName: rawData.categoryName,
                isUsed: rawData.isUsed,
                releases: rawData.releaseList.length > 0 ? transformedReleases : [{ release: '선택' }],
            });
            rawData.releaseList.length > 0 && setIsDropdownValid(true);
        }
    }, [dropDownData, isLoading, rawData, reset]);

    const onSubmit = async (data: any) => {
        const submitData = {
            ...data,
            addedReleaseIdList: data.releases.map((item: any) => item.release),
            ...(dataFetchEnable && { categoryId: Number(releaseId) }),
            ...(deletedReleases.length > 0 && { deletedReleaseIdList: deletedReleases }),
            ...(deletedReleases.length <= 0 && { deletedReleaseIdList: [] }),
        };

        //data Submit
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/categories/${dataFetchEnable ? 'update' : 'create'}`;
        console.log('submitData:', { ...submitData });
        // return false;

        if (!isDropdownValid) {
            messageApi.open({
                type: 'error',
                content: 'Release 유효성 검증실패. 다시 시도해주세요.',
                key: 'msg',
            });
            return false;
        }

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });
            await axios.post(apiUrl, { ...submitData });
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['technologies']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    const handleDelete = async () => {
        if (!releaseId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다...',
                duration: 0,
                key: 'msg',
            });

            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/categories/delete`, {
                deletedCategoryIdList: [releaseId],
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['technologies']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '삭제 중 오류가 발생했습니다.',
                key: 'msg',
            });
        }
    };

    const dropDownList = useMemo(() => {
        return [
            ...(dropDownData?.map((item: any) => {
                return {
                    value: item.releaseId,
                    label: item.releaseName,
                };
            }) || []),
        ];
    }, [dropDownData]);

    if (dataFetchEnable && (isLoading || !rawData)) return <LoadingDialog isLoading={isLoading} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id={'release-form'} onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label="사용 여부">
                <Controller
                    control={control}
                    name={'isUsed'}
                    rules={{ required: '필수값 입니다' }}
                    render={({ field }) => (
                        <div className={`flex gap-20 p-[10px]`}>
                            <Radio.Group
                                {...field}
                                defaultValue={'Y'}
                                options={[
                                    { value: 'Y', label: '노출' },
                                    { value: 'N', label: '미노출' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.isUsed?.message && <span className={'flex items-center p-[10px] text-sm text-red-500'}>{errors.isUsed.message}</span>}
            </FormField>

            <FormField label="카테고리명">
                <Controller
                    name={'categoryName'}
                    control={control}
                    rules={{ required: '필수값 입니다.' }}
                    render={({ field }) => <Input {...field} className={'w-2/3'} placeholder="카테고리 입력란입니다." />}
                />
                {errors.categoryName?.message && <span className={'flex items-center p-[10px] text-sm text-red-500'}>{errors.categoryName.message}</span>}
            </FormField>

            <FormField label="Release 선택">
                <div className="flex w-full flex-col gap-3">
                    {fields.map((field, index) => {
                        return (
                            <FormSubField hasBorder={index !== fields.length - 1} key={field.id}>
                                <Controller
                                    control={control}
                                    name={`releases.${index}.release`}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            value={field.value}
                                            onFocus={() => {
                                                previousValuesRef.current[index] = field.value;
                                            }}
                                            onChange={async (val) => {
                                                try {
                                                    const res = await axios.get(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/${val}/check-category`);
                                                    if (res.data?.data.message === '사용 가능한 Release 입니다.') {
                                                        field.onChange(val); // react-hook-form 에 반영
                                                        setIsDropdownValid(true);
                                                    } else {
                                                        message.warning('해당 Release는 사용할 수 없습니다.');
                                                        setIsDropdownValid(false);
                                                        setValue(`releases.${index}.release`, previousValuesRef.current[index]);
                                                    }
                                                } catch (err) {
                                                    console.error(err);
                                                    message.error('유효성 검사 중 오류가 발생했습니다.');
                                                    setValue(`releases.${index}.release`, previousValuesRef.current[index]);
                                                }
                                            }}
                                            className="w-[520px]"
                                            placeholder="선택해주세요"
                                            options={dropDownList}
                                        />
                                    )}
                                />
                                {index === 0 ? (
                                    <Button width="w-[86px]" variant="navy" onClick={() => append({ release: '선택' })}>
                                        추가
                                    </Button>
                                ) : (
                                    <Button
                                        width="w-[86px]"
                                        variant="red"
                                        onClick={() => {
                                            const removedItem = getValues(`releases.${index}.release`);
                                            setDeletedReleases((prev) => [...prev, removedItem]);
                                            remove(index);
                                        }}
                                    >
                                        삭제
                                    </Button>
                                )}
                            </FormSubField>
                        );
                    })}
                </div>
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete, // 여기서 props 주입
                      state: dataFetchEnable ? 'update' : 'create',
                  })
                : children}
        </form>
    );
};

export default FormSection;
