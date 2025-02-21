import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState, useRef, useEffect } from 'react';
import IconX from '@/components/icon/icon-x';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import { BaseForm } from '@/components/common/form/BaseForm';
import { AnnouncementFormSchema, AnnouncementFormType } from '@/types/bulletin-board/schema';
import { useZodForm } from '@/hooks/useZodForm';
import { DEXT5Editor } from 'dext5editor-react';
import { UpdateFormButton, ListFormButton } from '@/components/common/button/form';

interface RegisterProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: AnnouncementFormType) => void;
    title: string;
    initialData?: Partial<AnnouncementFormType>;
    isEdit?: boolean;
}

const ComponentsSiteRegister = ({
    isOpen,
    onClose,
    onSubmit,
    title,
    initialData,
    isEdit
}: RegisterProps) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [files, setFiles] = useState<File[]>([]);
    const [selectedFileName, setSelectedFileName] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const fileDisplayRef = useRef<HTMLInputElement>(null);
    const [formData, setFormData] = useState<Partial<AnnouncementFormType>>({
        ...initialData,
        potShowFlag: initialData?.potShowFlag || 'Y',
        files: initialData?.files || undefined
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const { getFieldConfigs, generateFormField } = useZodForm(AnnouncementFormSchema);

    const handleChange = (field: keyof AnnouncementFormType) => (value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = e.target.files;
        if (fileList && fileList.length > 0) {
            // 여러 파일을 배열로 변환
            const newFiles = Array.from(fileList);
            setFiles(newFiles);
            // 파일 이름들을 콤마로 구분하여 표시
            setSelectedFileName(newFiles.map(file => file.name).join(', '));
            
            const fileData = newFiles.map(file => ({
                fileName: file.name,
                fileSize: file.size,
                file: file
            }));

            setFormData(prev => ({
                ...prev,
                files: fileData
            }));

            if (fileDisplayRef.current) {
                fileDisplayRef.current.setAttribute('data-files', JSON.stringify(fileData));
            }

            setErrors(prev => {
                const { files: _, ...rest } = prev;
                return rest;
            });
        }
    };

    const handleFileRemove = (index: number) => {
        // 기존 파일 배열을 복사하여 특정 인덱스의 파일만 제거
        const updatedFiles = [...files];
        updatedFiles.splice(index, 1);
        
        setFiles(updatedFiles);
        setSelectedFileName(updatedFiles.map(file => file.name).join(', '));
        
        // formData 업데이트
        setFormData(prev => ({
            ...prev,
            files: updatedFiles.length > 0 ? updatedFiles.map(file => ({
                fileName: file.name,
                fileSize: file.size,
                file: file
            })) : undefined,
            binaryFiles: updatedFiles
        }));

        // 파일 표시 input 업데이트
        if (fileDisplayRef.current) {
            fileDisplayRef.current.value = updatedFiles.length > 0 
                ? `${updatedFiles.length}개의 파일이 선택됨` 
                : '';
            fileDisplayRef.current.setAttribute('data-files', JSON.stringify(updatedFiles.length > 0 
                ? updatedFiles.map(file => ({
                    fileName: file.name,
                    fileSize: file.size,
                    file: file
                })) 
                : []
            ));
        }
    };

    const fieldConfigs = getFieldConfigs({
        additionalProps: {
            content: {
                type: 'textarea',
            },
            files: {
                type: 'file',
                accept: '.pdf',
                multiple: true,
                label: '첨부파일',
                files: formData.files,
                'data-files': JSON.stringify(formData.files),
                onFileRemove: handleFileRemove,
                fileInputRef,
                fileDisplayRef
            }
        }
    });
        

    const handleSubmit = async (data: AnnouncementFormType) => {
        try {
            // DEXT5 에디터의 내용을 가져오기
            const editorContent = (window as any).DEXT5.getBodyValue('content');

            const submitData = {
                ...data,
                content: editorContent,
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
        setSelectedFileName('');
        // 파일 input 초기화
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        // 파일 표시 input 초기화
        if (fileDisplayRef.current) {
            fileDisplayRef.current.value = '';
            fileDisplayRef.current.setAttribute('data-files', '[]');
        }
        setErrors({});
        onClose();
    }

    const renderFormFields = () => {
        return Object.entries(fieldConfigs).map(([fieldName, config]) => {
            const key = fieldName as keyof AnnouncementFormType;
            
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
                                    // formData 업데이트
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
            
            return (
                <div key={key}>
                    {generateFormField(
                        fieldName,
                        config,
                        // key === 'files' ? selectedFileName : (formData[key] || ''),
                        key === 'files' ? selectedFileName : (formData[key] || ''),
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
                            <Dialog.Panel className="panel w-full max-w-6xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    {title} 공지사항 {isEdit ? '수정' : '등록'}
                                </div>
                                <div className="p-5">
                                    <BaseForm
                                        schema={AnnouncementFormSchema}
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                        onError={setErrors}
                                        fieldConfigs={fieldConfigs}
                                    >
                                        {renderFormFields()}
                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <UpdateFormButton
                                                text={isEdit ? '수정' : '등록'}
                                                type="submit"
                                                className="btn btn-primary"
                                                onClick={() => handleSubmit(formData)}
                                            />
                                            <ListFormButton
                                                text="목록"
                                                className="btn btn-outline-dark"
                                                onClick={handleReset}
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
    );
};

export default ComponentsSiteRegister;