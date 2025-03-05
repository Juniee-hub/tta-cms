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
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { FormField } from '@/components/common/form/FormField';


interface EditProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: AnnouncementUpdateFormType) => void;
    initialData: AnnouncementUpdateFormType;
    onDelete: (boardId: number) => void;
}

const ComponentsAnnouncementsEdit = ({ isOpen, onClose, onSubmit, initialData, onDelete }: EditProps) => {
    const [formData, setFormData] = useState<AnnouncementUpdateFormType>(initialData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [newFiles, setNewFiles] = useState<File[]>([]);
    const [deleteModal, setDeleteModal] = useState(false);

    const { getFieldConfigs, generateFormField } = useZodForm(AnnouncementUpdateFormSchema);

    const handleChange = (field: keyof AnnouncementUpdateFormType) => (value: any) => {
        const newValue = value?.target?.value !== undefined ? value.target.value : value;
        setFormData((prev) => ({
            ...prev,
            [field]: newValue,
        }));
        setErrors((prev) => ({
            ...prev,
            [field]: '',
        }));
    };

    const handleFileAdd = (files: FileList | File[]) => {
        const fileArray = Array.from(files); // FileList를 배열로 변환
        setNewFiles((prev) => [...prev, ...fileArray]);
    };

    const handleFileRemove = (file: any) => {
        if (file instanceof File) {
            setNewFiles((prev) => prev.filter((f) => f !== file));
        } else {
            setFormData((prev) => ({
                ...prev,
                files: prev.files?.filter((f) => f.fileId !== file.fileId) || [],
            }));
        }
    };

    const handleDeleteIdChange = (deleteFileIds: string) => {
        setFormData((prev) => ({
            ...prev,
            deleteFileId: deleteFileIds,
        }));
    };

    const fieldConfigs = getFieldConfigs({
        additionalProps: {
            boardId: {
                type: 'hidden',
                value: initialData.boardId,
            },
            createdDate: {
                type: 'text',
                value: initialData.createdDate,
                label: '등록일',
                required: false,
                readOnly: true,
            },
            updatedDate: {
                type: 'text',
                value: initialData.updatedDate,
                label: '수정일',
                required: false,
                readOnly: true,
            },
            creator: {
                type: 'text',
                value: initialData.creator,
                label: '작성자',
                required: false,
                readOnly: true,
            },
            creatorNm: {
                type: 'text',
                value: initialData.creatorNm,
                label: '작성자명',
                required: false,
                readOnly: true,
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
                    { label: '표출안함', value: 'N' },
                ],
            },
            deleteFileId: {
                type: 'hidden',
                value: initialData.deleteFileId,
            },
        },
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
            const fileData = newFiles.map((file) => ({
                fileName: file.name,
                fileSize: file.size,
                file: file,
            }));

            const editorContent = (window as any).DEXT5.getBodyValue('content');

            const submitData = {
                ...data,
                content: editorContent,
                files: fileData,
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
                    if (['boardId','createdDate', 'updatedDate', 'creator', 'creatorNm'].includes(key)) {
                        return (
                            <FormField.Input
                                label={config.label || fieldName}
                                value={key === 'createdDate' || key === 'updatedDate' ? config.value.split('T')[0] : config.value}
                                readOnly
                                disabled
                                minWidth="min-w-[7.00rem]"
                            />
                        );
                    }

                    // DEXT5 에디터
                    if (key === 'content') {
                        return (
                            <FormField.WebEditor
                                label="내용"
                                id="content"
                                value={formData.content || ''}
                                editorConfig={{
                                    id: 'content',
                                    initData: formData.content || '',
                                }}
                                site="portal"
                                minWidth="min-w-[7.00rem]"
                            />
                        );
                    }

                    // 나머지 일반 필드들
                    return (
                        <div key={key}>
                            {generateFormField(fieldName, config, formData[key] || '', (e: any) => handleChange(key)(e?.target?.value !== undefined ? e.target.value : e), errors[key], {minWidth: "min-w-[7.00rem]"})}
                        </div>
                    );
                })}

                {/* 수정필요 */}
                <FileAttachment
                    files={formData.files || []}
                    newFiles={newFiles}
                    deleteFileIds={formData.deleteFileId || ''}
                    onFileAdd={handleFileAdd}
                    onFileRemove={handleFileRemove}
                    onDeleteIdChange={handleDeleteIdChange}
                    selectedFilesCount={newFiles.length + (formData.files?.length || 0)}
                    minWidth="min-w-[7.00rem]"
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
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    
                                    <ModalCloseButton handleCloseModal={handleCancel} />
                                    
                                    <ModalTitle title={'공지사항 수정'}/>
                                    
                                    <div className="">
                                        <BaseForm schema={AnnouncementUpdateFormSchema} onSubmit={handleSubmit} className="space-y-4" onError={setErrors} fieldConfigs={fieldConfigs}>
                                            {renderFormFields()}

                                            <div className="mt-8 flex items-center justify-end gap-2">
                                                <ListFormButton text="목록" className="btn btn-outline-dark" onClick={handleCancel} />
                                                <UpdateFormButton text="수정" type="submit" className="btn btn-primary" onClick={() => handleSubmit(formData)} />
                                                {/* <DeleteFormButton text="삭제" className="btn btn-danger" onClick={handleDelete} /> */}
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
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                        className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="mt-2 bg-[#fbfbfb] py-4 text-center text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">삭제 확인</div>
                                    <div className="">
                                        <p className="text-center">해당 공지사항을 삭제하시겠습니까?</p>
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
