'use client';
import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Input, InputNumber, message, Radio, Select } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

const DATE_CRITERIA = {
    year: [...Array(dayjs().year() - 2020)].map((_, i) => 2021 + i),
    quarter: ['Q1', 'Q2', 'Q3', 'Q4'],
};

type addDataType = {
    dataName: string;
    firstYear: string;
    firstQuarter: string;
    secondYear: string;
    secondQuarter: string;
};

type readDataType = {
    dataName: string;
    startYear: string;
    startQuarter: string;
    endYear: string;
    endQuarter: string;
};

type FormValues = {
    isUsed: string;
    exposureSeq: number;
    projectName: string;
    datas: addDataType[];
};
type DateField = 'firstYear' | 'firstQuarter' | 'secondYear' | 'secondQuarter';

const quarterToMonth = (q: string) => {
    switch (q) {
        case 'Q1':
            return 1;
        case 'Q2':
            return 4;
        case 'Q3':
            return 7;
        case 'Q4':
            return 10;
        default:
            return 0;
    }
};

const isValidDateRange = (firstYear: string | null, firstQuarter: string | null, secondYear: string | null, secondQuarter: string | null) => {
    if (!firstYear || !firstQuarter || !secondYear || !secondQuarter) return true;

    const start = dayjs()
        .year(Number(firstYear))
        .month(quarterToMonth(firstQuarter) - 1);
    const end = dayjs()
        .year(Number(secondYear))
        .month(quarterToMonth(secondQuarter) - 1);

    return start <= end;
};

const VALIDATION_MESSAGE = {
    REQUIRED: '필수값입니다.',
};

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const releaseId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();
    const {
        handleSubmit,
        control,
        getValues,
        formState: { errors },
        setError,
        reset,
        clearErrors,
    } = useForm<FormValues>({
        defaultValues: {
            isUsed: 'Y',
            exposureSeq: 0,
            projectName: '',
            datas: [
                {
                    dataName: '',
                    firstYear: '',
                    firstQuarter: '',
                    secondYear: '',
                    secondQuarter: '',
                },
            ],
        },
        mode: 'onChange',
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'datas',
    });

    const validateDateRange = (index: number) => {
        const values = getValues(`datas.${index}`);
        const valid = isValidDateRange(values.firstYear, values.firstQuarter, values.secondYear, values.secondQuarter);
        if (!valid) {
            setError(`datas.${index}.secondQuarter`, {
                type: 'manual',
                message: '시작일은 종료일보다 빠르거나 같아야 합니다.',
            });
        } else {
            clearErrors(`datas.${index}.secondQuarter`);
        }
    };

    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['ongoing-projects', 'detail', releaseId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/ongoing-projects/${releaseId}`);
                return await response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (rawData && !isLoading) {
            reset({
                isUsed: rawData.isUsed,
                projectName: rawData.projectName,
                exposureSeq: rawData.exposureSeq,
                datas: rawData.dataList.map((item: readDataType) => {
                    const { dataName, startYear, startQuarter, endYear, endQuarter } = item;
                    return {
                        dataName,
                        firstYear: startYear,
                        firstQuarter: `Q${startQuarter}`,
                        secondYear: endYear,
                        secondQuarter: `Q${endQuarter}`,
                    };
                }),
            });
        }
    }, [rawData, isLoading, reset]);

    const onSubmit = async (data: FormValues) => {
        let isValid = true;

        data.datas.forEach((_, index) => {
            const values = getValues(`datas.${index}`);
            const valid = isValidDateRange(values.firstYear, values.firstQuarter, values.secondYear, values.secondQuarter);
            if (!valid) {
                isValid = false;
                setError(`datas.${index}.secondQuarter`, {
                    type: 'manual',
                    message: '시작일은 종료일보다 빠르거나 같아야 합니다.',
                });
            }
        });

        if (!isValid) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            return; // 유효하지 않으면 제출 중단
        }

        const submitData = {
            ...data,
            rtType: 'R',
            ...(dataFetchEnable && { projectSeq: Number(releaseId) }),
            dataList: data.datas.map((data: addDataType) => {
                const { dataName, firstYear, firstQuarter, secondYear, secondQuarter } = data;
                return {
                    dataName,
                    startYear: Number(firstYear),
                    startQuarter: Number(firstQuarter?.substring(1)),
                    endYear: Number(secondYear),
                    endQuarter: Number(secondQuarter?.substring(1)),
                };
            }),
        };

        console.log('제출된 데이터:', submitData);

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/ongoing-projects/${dataFetchEnable ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['ongoing-projects']);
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

            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/ongoing-projects/delete`, {
                projectSeqList: [releaseId],
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['ongoing-projects']);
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

    if (dataFetchEnable && (isLoading || !rawData)) return <LoadingDialog isLoading={isLoading} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id={'release-form'} onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}

            <FormField label="사용 여부">
                <Controller
                    control={control}
                    name={'isUsed'}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <div className="flex gap-20 p-[10px]">
                            <Radio.Group
                                {...field}
                                options={[
                                    { value: 'Y', label: '노출' },
                                    { value: 'N', label: '미노출' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.isUsed?.message && <span className="p-[10px] text-sm text-red-500">{errors.isUsed.message}</span>}
            </FormField>

            <FormField label="노출 순서">
                <Controller
                    control={control}
                    name={'exposureSeq'}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => <InputNumber {...field} max={99999} min={0} className={'w-1/2'} placeholder="*숫자가 가장 적을수록 상위에 노출됩니다." />}
                />
                {errors.exposureSeq?.message && <span className="p-[10px] text-sm text-red-500">{errors.exposureSeq.message}</span>}
            </FormField>

            <FormField label="제목" isRequired>
                <Controller
                    control={control}
                    name={'projectName'}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => <Input {...field} className={'w-2/3'} placeholder={'제목을 입력해주세요'} />}
                />
                {errors.projectName?.message && <span className="p-[10px] text-sm text-red-500">{errors.projectName.message}</span>}
            </FormField>

            <section className="my-6 flex w-full justify-end">
                <Button
                    width="w-[66px]"
                    fontWeight="bold"
                    onClick={() =>
                        append({
                            dataName: '',
                            firstYear: '',
                            firstQuarter: '',
                            secondYear: '',
                            secondQuarter: '',
                        })
                    }
                >
                    추가
                </Button>
            </section>

            <div className="flex w-full flex-col">
                {fields.map((field, index) => (
                    <React.Fragment key={field.id}>
                        <div className={`${index === 0 ? 'border-t border-[#052561]' : ''}`} />
                        <FormField label={`Data ${String(index + 1).padStart(2, '0')}`}>
                            <div className="flex w-full flex-col">
                                <FormSubField hasBorder>
                                    <Controller
                                        control={control}
                                        name={`datas.${index}.dataName`}
                                        rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                                        render={({ field }) => <Input {...field} className={'w-2/3'} placeholder="내용 입력란입니다." />}
                                    />
                                    {errors.datas?.[index]?.dataName?.message && <span className="mt-1 text-sm text-red-500">{errors.datas[index].dataName?.message}</span>}
                                </FormSubField>

                                <div className="mt-[10px] flex w-full items-center justify-between gap-2">
                                    <div className="flex h-11 items-center gap-2">
                                        {(['firstYear', 'firstQuarter', 'secondYear', 'secondQuarter'] as DateField[]).map((fieldName) => (
                                            <>
                                                <Controller
                                                    key={fieldName}
                                                    name={`datas.${index}.${fieldName}` as const}
                                                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                                                    control={control}
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            className="w-[200px]"
                                                            placeholder="선택"
                                                            options={
                                                                fieldName.includes('Year')
                                                                    ? DATE_CRITERIA.year.map((y) => ({
                                                                          value: String(y),
                                                                          label: String(y),
                                                                      }))
                                                                    : DATE_CRITERIA.quarter.map((q) => ({
                                                                          value: q,
                                                                          label: q,
                                                                      }))
                                                            }
                                                            onChange={(val) => {
                                                                field.onChange(val);
                                                                validateDateRange(index);
                                                            }}
                                                        />
                                                    )}
                                                />
                                                {fieldName === 'firstQuarter' && <div className={'flex items-center'}>~</div>}
                                            </>
                                        ))}
                                    </div>
                                    <Button
                                        width="w-[66px]"
                                        variant="red"
                                        fontWeight="bold"
                                        onClick={() => {
                                            remove(index);
                                        }}
                                    >
                                        삭제
                                    </Button>
                                </div>

                                {errors.datas?.[index]?.secondQuarter?.message && <span className="mt-1 text-sm text-red-500">{errors.datas[index].secondQuarter?.message}</span>}
                            </div>
                        </FormField>
                    </React.Fragment>
                ))}
            </div>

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
