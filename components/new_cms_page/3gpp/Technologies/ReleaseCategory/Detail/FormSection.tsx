'use client';
import LoadingDialog from '@/components/common/form/Loading';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

const mockReleases = ['Release15', 'Release16', 'Release17', 'Release18', 'Release50'];

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const releaseId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);
    const radioBoxData = ['노출', '미노출'];
    const [visibility, setVisibility] = useState<string>('');
    const [releases, setReleases] = useState<string[]>(['선택']);

    const { handleSubmit, control, register, setValue, getValues, reset } = useForm({
        defaultValues: {
            title: '',
            content: '',
        },
    });

    // create,update 확인하여 react-query enable 처리
    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['releaseCategory', 'detail', releaseId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/${releaseId}`);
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
            reset({
                title: rawData.releaseName,
            });
        }
    }, [isLoading, rawData, reset]);

    const onSubmit = async (data: any) => {
        const submitData = { ...data }

        //data Submit
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/categories/${dataFetchEnable ? 'update' : 'create'}`;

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

            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/delete`, {
                deleteReleaseIdList: [releaseId],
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
    const actions = {
        addRelease: () => {
            setReleases([...releases, '선택']);
        },
        deleteRelease: (index: number) => {
            setReleases(releases.filter((_, i) => i !== index));
        },
    };
    if (dataFetchEnable && (isLoading || !rawData)) return <LoadingDialog isLoading={isLoading} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            <FormField label="사용 여부">
                <RadioBox name="visibility" datas={radioBoxData} checkedValue={visibility} onChange={(e) => setVisibility(e.target.value)} />
            </FormField>

            <FormField label="카테고리명">
                <Input name="categoryName" placeholder="카테고리 입력란입니다." />
            </FormField>

            <FormField label="Release 선택">
                <div className="flex w-full flex-col gap-3">
                    {releases.map((release, index) => (
                        <FormSubField hasBorder={index !== releases.length - 1} key={index}>
                            <Dropdown
                                width="w-[520px]"
                                label={release}
                                items={mockReleases}
                                currentValue={release}
                                onChangeValue={(e) => setReleases(releases.map((release, dropdownIndex) => (index === dropdownIndex ? e : release)))}
                            />
                            {index === 0 ? (
                                <Button width="w-[86px]" variant="navy" onClick={actions.addRelease}>
                                    추가
                                </Button>
                            ) : (
                                <Button width="w-[86px]" variant="red" onClick={() => actions.deleteRelease(index)}>
                                    삭제
                                </Button>
                            )}
                        </FormSubField>
                    ))}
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
