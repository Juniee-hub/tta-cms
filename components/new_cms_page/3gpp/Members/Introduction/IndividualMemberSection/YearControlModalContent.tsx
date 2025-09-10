'use client';

import React from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { useQueryClient } from '@tanstack/react-query';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { message } from 'antd';
import axios from '@/lib/axios';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    years: string[];
    actions: {
        YearControlModalSave: () => void;
    };
}

const columns = [
    { key: 'year', label: '연도', width: 'flex-[1_0_0]', type: 'number' },
    { key: 'delete', label: '관리', width: 'w-[106px]' },
];

type YearItem = {
    year: string;
};

type FormValue = {
    yearList: YearItem[];
};

const YearControlModalContent = ({ isOpen, onClose, years, actions }: Props) => {
    const queryClient = useQueryClient();
    const [messageApi, contextHolder] = message.useMessage();

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<FormValue>({
        defaultValues: {
            yearList: years.map((year) => ({
                year: parseInt(year, 10).toString(),
            })),
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'yearList',
    });

    const onConfirm = (message: string) => {
        return window.confirm(message);
    };

    const tmpActions = {
        YearAdd: () => {
            append({ year: '' });
        },
        YearDelete: (id: number) => {
            if (onConfirm('삭제하시겠습니까?')) {
                remove(id);
            }
        },
    };

    const handleClose = () => {
        reset({
            yearList: years.map((year) => ({
                year: parseInt(year, 10).toString(),
            })),
        });
        onClose();
    };

    const onSubmit = async (data: FormValue) => {
        const yearList: number[] = data.yearList.map((item) => parseInt(item.year, 10));
        console.log('yearList: ', yearList);
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/im3gpp/years/update`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
            });

            await axios.post(apiUrl, {
                yearList: yearList,
            });

            messageApi.open({
                type: 'success',
                content: '저장되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['im3gpp-years']);
                    // @ts-ignore
                    queryClient.invalidateQueries(['im3gpp']);
                    onClose();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러, 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    return (
        <>
            {contextHolder}
            <form onSubmit={handleSubmit(onSubmit)} id={'year-control-form'}>
                <ModalLayout isOpen={isOpen} onClose={handleClose} title="연도관리">
                    <div>
                        <table className="w-[632px] table-fixed">
                            <thead className="h-12 border-t border-[#052561]">
                                <tr>
                                    {columns.map((column) => (
                                        <TableHeaderCell key={column.key} width={column.width} className="bg-[#F4F5F6] text-[#131416]">
                                            {column.label}
                                            {column.key === 'year' && (
                                                <Button width="w-[55px]" fontWeight="bold" onClick={tmpActions.YearAdd}>
                                                    추가
                                                </Button>
                                            )}
                                        </TableHeaderCell>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {fields.map((year, index) => {
                                    return (
                                        <tr key={year.id}>
                                            {columns.map((column) => {
                                                if (column.key === 'delete') {
                                                    return (
                                                        <TableRowCellDetail key={column.key} width={column.width}>
                                                            <Button width="w-[66px]" fontWeight="bold" variant="red" onClick={() => tmpActions.YearDelete(index)}>
                                                                삭제
                                                            </Button>
                                                        </TableRowCellDetail>
                                                    );
                                                }
                                                return (
                                                    <TableRowCellDetail key={column.key} width={column.width}>
                                                        <Controller
                                                            name={`yearList.${index}.year`}
                                                            control={control}
                                                            rules={{ required: '필수값 입니다.' }}
                                                            render={({ field }) => <Input {...field} placeholder={'예) 2025'} onChange={(e) => field.onChange(e.target.value)} />}
                                                        />
                                                        {errors.yearList?.[index]?.year?.message && <span className="p-[10px] text-sm text-red-500">{errors.yearList?.[index]?.year?.message}</span>}
                                                    </TableRowCellDetail>
                                                );
                                            })}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <section className="mt-8 flex justify-center gap-3">
                        <Button width="w-[108px]" fontWeight="bold" onClick={handleClose}>
                            닫기
                        </Button>
                        <Button width="w-[108px]" fontWeight="bold" variant="navy" type={'submit'} form={'year-control-form'}>
                            저장
                        </Button>
                    </section>
                </ModalLayout>
            </form>
        </>
    );
};

export default YearControlModalContent;
