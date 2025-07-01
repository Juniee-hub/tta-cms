'use client';

import { FormField } from '@/components/common/form/FormField';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { Transition, Dialog } from '@headlessui/react';
import { Fragment, useEffect } from 'react';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

interface DataRoomFormProps {
    title: string;
    modal: boolean;
    formData: any;
    setFormData: (data: any) => void;
    isEdit: boolean;
    handleReset: () => void;
    onSubmit: (e: React.FormEvent) => void;
    setValue: any;
    errors: any;
    files: any[];
    setFiles: (files: any[]) => void;
    imageFiles?: any[];
    setImageFiles?: (files: any[]) => void;
    activeDeleteFile?: boolean;
    setActiveDeleteFile?: (active: boolean) => void;
    handleSetFileDeleteIds?: (fileId: number) => void;
    showMainCategory?: boolean;
    showSubCategory?: boolean;
    mainCodeInfos?: any[];
    subCodeInfos?: any[];
    showDownloadFlag?: boolean;
    readOnly?: boolean;
    showPotShowFlag?: boolean;
    siteCodeId?: number;
    webEditorParameterName?: string;
    ForOnlyPotShowFlag?: boolean;
}

const DataRoomForm = ({
    title,
    modal,
    formData,
    setFormData,
    isEdit,
    handleReset,
    onSubmit,
    setValue,
    errors,
    files,
    setFiles,
    imageFiles,
    setImageFiles,
    activeDeleteFile,
    setActiveDeleteFile,
    handleSetFileDeleteIds,
    showMainCategory = false,
    showSubCategory = false,
    mainCodeInfos = [],
    subCodeInfos = [],
    showDownloadFlag = false,
    readOnly = false,
    showPotShowFlag = false,
    siteCodeId = 2,
    webEditorParameterName = 'content',
    ForOnlyPotShowFlag = false,
}: DataRoomFormProps) => {

    let site = 'portal';
    useEffect(() => {
        if (siteCodeId === 4) {
            site = 'cnsut';
        }
    }, [siteCodeId]);

    return (
        <Transition appear show={modal} as={Fragment}>
            <Dialog as="div" open={modal} onClose={handleReset} className="relative z-50">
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
                                <ModalCloseButton handleCloseModal={handleReset} />

                                <ModalTitle title={title ? isEdit ? `${title} 자료실 수정` : `${title} 자료실 등록` : isEdit ? '자료실 수정' : '자료실 등록'} />

                                <form onSubmit={onSubmit}>
                                    {showMainCategory && (
                                        <FormField.Select
                                            className="relative z-20"
                                            label="구분"
                                            name="mainCate"
                                            value={formData.mainCate}
                                            options={mainCodeInfos.map((item) => ({
                                                label: item.codeNameKr,
                                                value: item.codeId,
                                            }))}
                                            onChange={(selectedOption) => {
                                                if (selectedOption) {
                                                    setFormData((prev: any) => ({
                                                        ...prev,
                                                        mainCate: Number(selectedOption),
                                                    }));
                                                    setValue('mainCate', Number(selectedOption));
                                                }
                                            }}
                                            required={siteCodeId === 2 || !readOnly}
                                            error={errors.mainCate?.message}
                                            disabled={readOnly}
                                        />
                                    )}

                                    {showSubCategory && (
                                        <FormField.Select
                                            label="세부구분"
                                            name="subCate"
                                            value={formData.subCate}
                                            options={subCodeInfos.map((item) => ({ 
                                                value: item.codeId, 
                                                label: item.codeNameKr 
                                            }))}
                                            onChange={(selectedOption) => {
                                                if (selectedOption) {
                                                    setFormData((prev: any) => ({
                                                        ...prev,
                                                        subCate: Number(selectedOption),
                                                    }));
                                                    setValue('subCate', Number(selectedOption));
                                                }
                                            }}
                                            required={siteCodeId === 2 || !readOnly}
                                            error={errors.subCate?.message}
                                            disabled={readOnly}
                                        />
                                    )}

                                    <FormField.DatePicker
                                        label="등록일"
                                        value={formData.publishedDate || formData.createdDate}
                                        onChange={(date) => setFormData((prev: any) => ({ 
                                            ...prev, 
                                            publishedDate: date 
                                        }))}
                                        required={siteCodeId === 2 || !readOnly}
                                        readOnly={readOnly}
                                    />

                                    <FormField.Input
                                        label="제목"
                                        name="title"
                                        value={formData.title}
                                        onChange={(e) => {
                                            setFormData((prev: any) => ({ ...prev, title: e.target.value }));
                                            setValue('title', e.target.value);
                                        }}
                                        error={errors.title?.message}
                                        required={siteCodeId === 2 || !readOnly}
                                        maxLength={300}
                                        readOnly={readOnly}
                                        count={!readOnly}
                                    />

                                    <FormField.Radio
                                        label="상단고정"
                                        name="pinnedFlag"
                                        value={formData.pinnedFlag || 'N'}
                                        options={[
                                            { label: '고정', value: 'Y' },
                                            { label: '미고정', value: 'N' },
                                        ]}
                                        onChange={(value) => {
                                            setValue('pinnedFlag', value);
                                            setFormData({ ...formData, pinnedFlag: value });
                                        }}
                                        required={true}
                                    />

                                    {showPotShowFlag && (
                                        <FormField.Radio
                                            label="표출 여부"
                                            name="potShowFlag"
                                            options={[
                                                { label: '표출', value: 'Y' },
                                                { label: '미표출', value: 'N' },
                                            ]}
                                            value={formData.potShowFlag}
                                            onChange={(value) => setFormData((prev: any) => ({ 
                                                ...prev, 
                                                potShowFlag: value 
                                            }))}
                                            required={true}
                                        />
                                    )}

                                    <FormField.WebEditor
                                        label="내용"
                                        name={webEditorParameterName}
                                        site={siteCodeId === 2 ? 'cnsut' : 'portal'}
                                        value={formData[webEditorParameterName] || ''}
                                        editorConfig={{
                                            id: webEditorParameterName,
                                            initData: formData[webEditorParameterName] || '',
                                        }}
                                        required={siteCodeId === 2 || !readOnly}
                                        error={errors[webEditorParameterName]?.message}
                                        disabled={readOnly}
                                        readOnly={readOnly}
                                    />

                                    <FormField.FileAttachmentForm
                                        files={files}
                                        setFiles={setFiles}
                                        activeDeleteFile={activeDeleteFile}
                                        setActiveDeleteFile={setActiveDeleteFile}
                                        handleSetFileDeleteIds={handleSetFileDeleteIds}
                                        error={errors.files?.message}
                                        required={siteCodeId === 2 || !readOnly}
                                        readOnly={readOnly}
                                        _type='board'
                                    />

                                    {siteCodeId === 4 && (
                                        <FormField.FileAttachmentForm
                                            label="이미지등록"
                                            files={imageFiles || []}
                                            setFiles={setImageFiles || (() => {})}
                                            readOnly={readOnly}
                                            activeDeleteFile={activeDeleteFile}
                                            setActiveDeleteFile={setActiveDeleteFile}
                                            handleSetFileDeleteIds={handleSetFileDeleteIds}
                                            // required={!ForOnlyPotShowFlag}
                                            
                                        />
                                    )}

                                    {showDownloadFlag && (
                                        <FormField.Radio
                                            label="다운로드 허용"
                                            name="downloadFlag"
                                            options={[
                                                { label: '허용', value: "Y" },
                                                { label: '미허용', value: "N" },
                                            ]}
                                            value={formData.downloadFlag}
                                            onChange={(value) => {
                                                setFormData((prev: any) => ({ 
                                                    ...prev, 
                                                    downloadFlag: value
                                                }));
                                            }}
                                            required={!ForOnlyPotShowFlag}
                                            error={errors.downloadFlag?.message}
                                            readOnly={readOnly}
                                        />
                                    )}

                                    <div className="mt-8 flex items-center justify-end gap-2">
                                        <ListFormButton text="목록" className="btn btn-outline-dark" onClick={handleReset} />
                                        {isEdit ? (
                                            <UpdateFormButton 
                                                text="수정" 
                                                type="submit" 
                                                onClick={() => handleUpdateContent({ 
                                                    setValue, 
                                                    setFormData, 
                                                    formData, 
                                                    parameterName: webEditorParameterName 
                                                })} 
                                            />
                                        ) : (
                                            <CreateFormButton 
                                                text="등록" 
                                                type="submit" 
                                                onClick={() => handleUpdateContent({ 
                                                    setValue, 
                                                    setFormData, 
                                                    formData, 
                                                    parameterName: webEditorParameterName 
                                                })} 
                                            />
                                        )}
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default DataRoomForm;