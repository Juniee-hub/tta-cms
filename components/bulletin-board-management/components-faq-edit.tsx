import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import IconX from '@/components/icon/icon-x';
import { BaseForm } from '@/components/common/form/BaseForm';
import { FaqUpdateFormSchema, FaqUpdateFormType } from '@/types/bulletin-board/schema';
import { useZodForm } from '@/hooks/useZodForm';

interface EditProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: FaqUpdateFormType) => void;
    initialData: FaqUpdateFormType;
    faqClasses: any[];
}

const ComponentsFaqEdit = ({
    isOpen,
    onClose,
    onSubmit,
    initialData,
    faqClasses = []
}: EditProps) => {
    const [formData, setFormData] = useState<FaqUpdateFormType>(initialData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    
    const { getFieldConfigs, generateFormField } = useZodForm(FaqUpdateFormSchema);

    const handleChange = (field: keyof FaqUpdateFormType) => (value: any) => {
        const newValue = value?.target?.value !== undefined ? value.target.value : value;
        setFormData(prev => ({
            ...prev,
            [field]: newValue
        }));
        setErrors(prev => ({
            ...prev,
            [field]: ''
        }));
    };

    const fieldConfigs = getFieldConfigs({
        additionalProps: {
            boardId: {
                type: 'hidden',
                value: initialData.boardId
            },
            createdDate: {
                type: 'text',
                value: initialData.createdDate,
                label: '등록일',
                required: false,
                readOnly: true
            },
            updatedDate: {
                type: 'text',
                value: initialData.updatedDate,
                label: '수정일',
                required: false,
                readOnly: true
            },
            creator: {
                type: 'text',
                value: initialData.creator,
                label: '작성자',
                required: false,
                readOnly: true
            },
            creatorNm: {
                type: 'text',
                value: initialData.creatorNm,
                label: '작성자명',
                required: false,
                readOnly: true
            },
            question: {
                type: 'textarea',
                placeholder: 'Q 내용을 입력해주세요',
            },
            answer: {
                type: 'textarea',
                placeholder: 'A 내용을 입력해주세요',
            },
            faqClass: {
                type: 'select',
                options: faqClasses.map(fc => ({
                    label: fc.faqClassNm,
                    value: String(fc.faqClassId)
                })),
                placeholder: '구분을 선택해주세요',
                value: initialData.faqClass
            },
            answerId: {
                type: 'hidden',
                value: initialData.answerId
            }
        }
    });

    const handleSubmit = async (data: FaqUpdateFormType) => {
        try {
            await onSubmit(data);
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    const renderFormFields = () => {
        return Object.entries(fieldConfigs).map(([fieldName, config]) => {
            const key = fieldName as keyof FaqUpdateFormType;

            // 읽기 전용 필드들
            if (['createdDate', 'updatedDate', 'creator', 'creatorNm'].includes(key)) {
                return (
                    <div className="mb-4 items-start justify-between gap-5 sm:flex md:gap-10">
                        <label className="w-24 shrink-0 pt-2">
                            {config.label || fieldName}
                        </label>
                        <div className="flex grow flex-col">
                            <input
                                type="text"
                                className="form-input bg-[#f1f2f3] cursor-not-allowed"
                                value={(key === 'createdDate' || key === 'updatedDate') ? config.value.split('T')[0] : config.value}
                                readOnly
                                disabled
                            />
                        </div>
                    </div>
                );
            }

            return (
                <div key={key}>
                    {generateFormField(
                        fieldName,
                        config,
                        formData[key] || '',
                        (e: any) => handleChange(key)(
                            e?.target?.value !== undefined ? e.target.value : e
                        ),
                        errors[key]
                    )}
                </div>
            );
        });
    };

    const handleReset = () => {
        // setFormData(initialData);
        setErrors({});
    };

    const handleCancel = () => {
        handleReset();
        onClose();
    };

    useEffect(() => {
        setFormData(initialData);
    }, [initialData]);

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" open={isOpen} onClose={onClose} className="relative z-50">
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-[black]/60" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center px-4 py-8">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    FAQ 수정
                                </div>
                                <div className="p-5">
                                    <BaseForm
                                        schema={FaqUpdateFormSchema}
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                        onError={setErrors}
                                        fieldConfigs={fieldConfigs}
                                    >
                                        {renderFormFields()}

                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <button type="submit" className="btn btn-primary">
                                                수정
                                            </button>
                                            <button type="button" className="btn btn-outline-dark" onClick={handleCancel}>
                                                취소
                                            </button>
                                        </div>
                                    </BaseForm>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default ComponentsFaqEdit; 