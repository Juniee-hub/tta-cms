import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState, useRef } from 'react';
import IconX from '@/components/icon/icon-x';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import { BaseForm } from '@/components/common/form/BaseForm';
import { DataRoomFormSchema, DataRoomFormType } from '@/types/bulletin-board/schema';
import { useZodForm } from '@/hooks/useZodForm';

interface RegisterProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: DataRoomFormType) => void;
    initialData?: Partial<DataRoomFormType>;
    isEdit?: boolean;
}

const ComponentsDataRoomRegister = ({
    isOpen,
    onClose,
    onSubmit,
    initialData,
    isEdit
}: RegisterProps) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [files, setFiles] = useState<File[]>([]);
    const [selectedFileNames, setSelectedFileNames] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const fileDisplayRef = useRef<HTMLInputElement>(null);
    const [formData, setFormData] = useState<Partial<DataRoomFormType>>({
        ...initialData,
        files: initialData?.files || undefined
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const { getFieldConfigs, generateFormField } = useZodForm(DataRoomFormSchema);

    const handleChange = (field: keyof DataRoomFormType) => (value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = e.target.files;
        if (fileList && fileList.length > 0) {
            const newFile = fileList[0];
            setFiles(prevFiles => [...prevFiles, newFile]);
            setSelectedFileNames(prevNames => [...prevNames, newFile.name]);
            
            const fileData = files.map(file => ({
                fileName: file.name,
                fileSize: file.size,
                file: file
            }));
            
            fileData.push({
                fileName: newFile.name,
                fileSize: newFile.size,
                file: newFile
            });

            setFormData(prev => ({
                ...prev,
                files: fileData
            }));

            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }

            setErrors(prev => {
                const { files: _, ...rest } = prev;
                return rest;
            });
        }
    };

    const handleFileRemove = (index: number) => {
        setFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
        setSelectedFileNames(prevNames => prevNames.filter((_, i) => i !== index));
        
        const updatedFileData = files
            .filter((_, i) => i !== index)
            .map(file => ({
                fileName: file.name,
                fileSize: file.size,
                file: file
            }));

        setFormData(prev => ({
            ...prev,
            files: updatedFileData.length > 0 ? updatedFileData : undefined
        }));

        if (fileDisplayRef.current) {
            fileDisplayRef.current.setAttribute('data-files', JSON.stringify(updatedFileData));
        }
    };

    const fieldConfigs = getFieldConfigs({
        additionalProps: {
            content: {
                type: 'textarea',
                placeholder: '자료 상세설명을 입력해주세요'
            },
            files: {
                type: 'file',
                accept: '.pdf',
                multiple: false,
                label: '첨부파일',
                files: formData.files,
                'data-files': JSON.stringify(formData.files),
                onFileRemove: handleFileRemove,
                fileInputRef,
                fileDisplayRef,
                selectedFileNames
            }
        }
    });

    const handleSubmit = async (data: DataRoomFormType) => {
        try {
            const submitData = {
                ...data,
                binaryFiles: files
            };
            await onSubmit(submitData);
            handleReset();
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    const handleReset = () => {
        setFormData({});
        setFiles([]);
        setSelectedFileNames([]);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        if (fileDisplayRef.current) {
            fileDisplayRef.current.value = '';
            fileDisplayRef.current.setAttribute('data-files', '[]');
        }
        setErrors({});
        onClose();
    }

    const renderFormFields = () => {
        return Object.entries(fieldConfigs).map(([fieldName, config]) => {
            const key = fieldName as keyof DataRoomFormType;
            
            return (
                <div key={key}>
                    {generateFormField(
                        fieldName,
                        config,
                        key === 'files' ? selectedFileNames.join(', ') : (formData[key] || ''),
                        key === 'files' 
                            ? handleFileChange 
                            : (e: any) => handleChange(key)(
                                e?.target?.value !== undefined ? e.target.value : e
                            ),
                        errors[key],
                        key === 'files' ? handleFileRemove : undefined
                    )}
                </div>
            );
        });
    };

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" open={isOpen} onClose={handleReset} className="relative z-50">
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
                                    자료실 등록
                                </div>
                                <div className="p-5">
                                    <BaseForm
                                        schema={DataRoomFormSchema}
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
                                                등록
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

export default ComponentsDataRoomRegister; 