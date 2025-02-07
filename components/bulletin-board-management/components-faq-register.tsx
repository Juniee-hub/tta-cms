import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useRef, useState } from 'react';
import IconX from '@/components/icon/icon-x';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import { BaseForm } from '@/components/common/form/BaseForm';
import { FaqFormSchema, FaqFormType } from '@/types/bulletin-board/schema';
import { useZodForm } from '@/hooks/useZodForm';

interface RegisterProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: FaqFormType) => void;
    initialData?: Partial<FaqFormType>;
    isEdit?: boolean;
    faqClasses?: any[];
}

const ComponentsFaqRegister = ({
    isOpen,
    onClose,
    onSubmit,
    initialData,
    isEdit,
    faqClasses = []
}: RegisterProps) => {
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [formData, setFormData] = useState<Partial<FaqFormType>>({
        ...initialData,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const { getFieldConfigs, generateFormField } = useZodForm(FaqFormSchema);

    const handleChange = (field: keyof FaqFormType) => (value: any) => {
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
                    value: fc.faqClassId
                })),
                placeholder: '구분을 선택해주세요',
            }
        }
    });

    const handleSubmit = async (data: FaqFormType) => {
        try {
            await onSubmit(data);
            setFormData({});
            setErrors({});
            onClose();
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    const renderFormFields = () => {
        return Object.entries(fieldConfigs).map(([fieldName, config]) => {
            const key = fieldName as keyof FaqFormType;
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
        setFormData({}); // 또는 setFormData({ ...initialData }) 초기값으로 리셋하고 싶은 경우
        setErrors({});
        onClose();
    }

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" open={isOpen} onClose={() => { onClose(); setFormData({}); setErrors({}); }} className="relative z-50">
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
                                    onClick={handleReset}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    FAQ 관리 {isEdit ? '수정' : '등록'}
                                </div>
                                <div className="p-5">
                                    <BaseForm
                                        schema={FaqFormSchema}
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                        onError={setErrors}
                                        fieldConfigs={fieldConfigs}
                                    >
                                        {renderFormFields()}

                                        <div className="mt-8 flex items-center justify-end">
                                            <button type="button" className="btn btn-outline-dark" onClick={handleReset}>
                                                목록
                                            </button>
                                            <button type="submit" className="btn btn-primary ltr:ml-3 rtl:mr-3">
                                                {isEdit ? '수정' : '등록'}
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

export default ComponentsFaqRegister; 