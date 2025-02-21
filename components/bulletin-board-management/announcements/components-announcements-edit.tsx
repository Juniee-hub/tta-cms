import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import IconX from '@/components/icon/icon-x';
import { BaseForm } from '@/components/common/form/BaseForm';
import { AnnouncementUpdateFormSchema, AnnouncementUpdateFormType } from '@/types/bulletin-board/schema';
import { useZodForm } from '@/hooks/useZodForm';
import FileAttachment from '@/components/common/form/FileAttachment';
import { DEXT5Editor } from 'dext5editor-react';
import { DeleteFormButton, ListFormButton } from '@/components/common/button/form';
import { UpdateFormButton } from '@/components/common/button/form';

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
    const [newFiles, setNewFiles] = useState<File[]>([]);
    const [deleteModal, setDeleteModal] = useState(false);
    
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

    const handleFileAdd = (files: FileList | File[]) => {
        const fileArray = Array.from(files); // FileList를 배열로 변환
        setNewFiles(prev => [...prev, ...fileArray]);
    };
    
    const handleFileRemove = (file: any) => {
        if (file instanceof File) {
            setNewFiles(prev => prev.filter(f => f !== file));
        } else {
            setFormData(prev => ({
                ...prev,
                files: prev.files?.filter(f => f.fileId !== file.fileId) || []
            }));
        }
    };

    const handleDeleteIdChange = (deleteFileIds: string) => {
        setFormData(prev => ({
            ...prev,
            deleteFileId: deleteFileIds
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
            const fileData = newFiles.map(file => ({
                fileName: file.name,
                fileSize: file.size,
                file: file
            }));

            const editorContent = (window as any).DEXT5.getBodyValue('content');
            
            const submitData = {
                ...data,
                content: editorContent,
                files: fileData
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

                    // DEXT5 에디터
                    if (key === 'content') {
                        return (
                            <div key={key} className="mb-4 items-start justify-between gap-5 sm:flex md:gap-10">
                                <label className="w-24 shrink-0 pt-2">
                                    내용
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="flex grow flex-col max-w-[calc(100%-136px)]">
                                    <DEXT5Editor
                                        id="content"
                                        name="content"
                                        initData={formData.content || ''}
                                        onEditorLoaded={(editor) => {
                                            if (formData.content) {
                                                editor.setBodyValue(formData.content);
                                            }
                                        }}
                                        onEditorChange={(editor) => {
                                            const content = editor.getBodyValue();
                                            setFormData(prev => ({
                                                ...prev,
                                                content: content
                                            }));
                                            // hidden input 업데이트
                                            const contentInput = document.querySelector('input[name="content"]') as HTMLInputElement;
                                            if (contentInput) {
                                                contentInput.value = content;
                                            }
                                        }}
                                        config={{
                                            HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/portal/web-editor',
                                            ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
                                        }}
                                    />
                                    {/* hidden input for form validation */}
                                    <input 
                                        type="hidden" 
                                        name="content" 
                                        defaultValue={formData.content || ''} 
                                    />
                                    {errors.content && (
                                        <span className="text-red-500 text-sm mt-1">{errors.content}</span>
                                    )}
                                </div>
                            </div>
                        );
                    }

                    // 나머지 일반 필드들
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
                
                <FileAttachment
                    files={formData.files || []}
                    newFiles={newFiles}
                    deleteFileIds={formData.deleteFileId || ''}
                    onFileAdd={handleFileAdd}
                    onFileRemove={handleFileRemove}
                    onDeleteIdChange={handleDeleteIdChange}
                    selectedFilesCount={newFiles.length + (formData.files?.length || 0)}
                />
            </>
        );
    };

    const handleReset = () => {
        setErrors({});
        setNewFiles([]);
    };

    const handleCancel = () => {
        handleReset();
        onClose();
    };

    useEffect(() => {
        setFormData(initialData);
        setNewFiles([]);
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
                            <Dialog.Panel className="panel w-full max-w-6xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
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

                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <UpdateFormButton
                                                text="수정"
                                                type="submit"
                                                className="btn btn-primary"
                                                onClick={() => handleSubmit(formData)}
                                            />
                                            <DeleteFormButton
                                                text="삭제"
                                                className="btn btn-danger"
                                                onClick={handleDelete}
                                            />
                                            <ListFormButton
                                                text="취소"
                                                className="btn btn-outline-dark"
                                                onClick={handleCancel}
                                            />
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