import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState, useRef } from 'react';
import IconX from '@/components/icon/icon-x';
import IconPdf from '@/components/icon/icon-pdf';
import { BaseForm } from '@/components/common/form/BaseForm';
import { AnnouncementUpdateFormSchema, AnnouncementUpdateFormType } from '@/types/bulletin-board/schema';
import { useZodForm } from '@/hooks/useZodForm';

interface EditProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: AnnouncementUpdateFormType) => void;
    initialData: AnnouncementUpdateFormType;
    onDelete: (boardId: number) => void;
}

const ComponentsAnnouncementsEdit = ({
    isOpen,
    onClose,
    onSubmit,
    initialData,
    onDelete,
}: EditProps) => {
    const [formData, setFormData] = useState<AnnouncementUpdateFormType>(initialData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [files, setFiles] = useState<any[]>([]);
    const [deleteModal, setDeleteModal] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    
    const { getFieldConfigs, generateFormField } = useZodForm(AnnouncementUpdateFormSchema);

    const handleChange = (field: keyof AnnouncementUpdateFormType) => (value: any) => {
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

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFiles(prevFiles => [...prevFiles, selectedFile]);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleRemoveFile = (file: any) => {
        if (file.fileId) {
            setFormData(prev => ({
                ...prev,
                deleteFileId: prev.deleteFileId ? [prev.deleteFileId, file.fileId].join(',') : [file.fileId].join(','),
                files: prev.files?.filter(f => f.fileId !== file.fileId) || []
            }));
        }
        setFiles(prevFiles => prevFiles.filter(f => f !== file));
    };

    const fieldConfigs = getFieldConfigs({
        additionalProps: {
            boardId: {
                type: 'hidden',
                value: initialData.boardId
            },
            title: {
                type: 'text',
                placeholder: '제목을 입력해주세요',
            },
            content: {
                type: 'textarea',
                placeholder: '내용을 입력해주세요',
            },
            potShowFlag: {
                type: 'radio',
                options: [
                    { label: '표출함', value: 'Y' },
                    { label: '표출안함', value: 'N' }
                ]
            },
            deleteFileId: {
                type: 'hidden',
                value: initialData.deleteFileId
            }
        }
    });

    const handleDelete = () => {
        setDeleteModal(true);
    };

    const handleConfirmDelete = async () => {
        await onDelete(initialData.boardId);
        setDeleteModal(false);
    };

    const handleSubmit = async (data: AnnouncementUpdateFormType) => {
        try {
            const submitData = {
                ...data,
                files: [...(formData.files || []), ...files]
            };
            await onSubmit(submitData);
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    const renderFormFields = () => {
        return (
            <>
                {Object.entries(fieldConfigs).map(([fieldName, config]) => {
                    const key = fieldName as keyof AnnouncementUpdateFormType;
                    if (key === 'files') return null;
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
                })}
                
                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                    <label htmlFor="attachment" className="w-24 shrink-0">
                        첨부파일
                    </label>
                    <div className="flex grow">
                        <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                            파일선택
                        </button>
                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                        <input
                            type="text"
                            id="attachment"
                            placeholder="No file selected"
                            value={[...(formData.files || []), ...files].map(file => file.fileName || file.name).join(', ')}
                            readOnly
                            className="form-input rounded-l-none"
                        />
                    </div>
                </div>
                <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                    <div className="w-24 shrink-0"></div>
                    <div className="flex flex-wrap items-center gap-2">
                        {[...(formData.files || []), ...files].map((file: any, index: number) => (
                            <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                <IconPdf className="!h-5 !w-5" />
                                <span>{file.fileName || file.name}</span>
                                <button type="button" onClick={() => handleRemoveFile(file)}>
                                    <IconX />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </>
        );
    };

    const handleReset = () => {
        setErrors({});
        setFiles([]);
    };

    const handleCancel = () => {
        handleReset();
        onClose();
    };

    useEffect(() => {
        setFormData(initialData);
        setFiles([]);
    }, [initialData]);

    return (
        <>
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
                                    공지사항 수정
                                </div>
                                <div className="p-5">
                                    <BaseForm
                                        schema={AnnouncementUpdateFormSchema}
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                        onError={setErrors}
                                        fieldConfigs={fieldConfigs}
                                    >
                                        {renderFormFields()}

                                        <div className="mt-8 flex items-center justify-end gap-4">
                                            <button type="button" className="btn btn-outline-dark" onClick={handleCancel}>
                                                취소
                                            </button>
                                            <button type="button" className="btn btn-danger" onClick={handleDelete}>
                                                삭제
                                            </button>
                                            <button type="submit" className="btn btn-primary">
                                                수정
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
        <Transition appear show={deleteModal} as={Fragment}>
            <Dialog as="div" open={deleteModal} onClose={() => setDeleteModal(false)}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0" />
                </Transition.Child>
                <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                    <div className="flex min-h-screen items-center justify-center px-4">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={() => setDeleteModal(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
                                    삭제 확인
                                </div>
                                <div className="p-5">
                                    <p className="text-center">
                                        해당 공지사항을 삭제하시겠습니까?
                                    </p>
                                    <div className="mt-8 flex items-center justify-end">
                                        <button type="button" className="btn btn-danger ltr:ml-4 rtl:mr-4" onClick={handleConfirmDelete}>
                                            확인
                                        </button>
                                        <button type="button" className="btn btn-outline-dark ltr:ml-2 rtl:mr-2" onClick={() => setDeleteModal(false)}>
                                            취소
                                        </button>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
        </>
    );
};

export default ComponentsAnnouncementsEdit; 