'use client';
import { Dialog, Transition } from '@headlessui/react';
import 'tippy.js/dist/tippy.css';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Select from 'react-select';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMailTemplatesResponse, MailTemplate } from '@/types/advisorySystem/types';
import { GetMailTemplateRequest, CreateMailTemplateRequest, UpdateMailTemplateRequest, DeleteMailTemplateRequest } from '@/types/advisorySystem/parameters';
import { FormField } from '@/components/common/form/FormField';
import { DatePickerFilter } from '@/components/common/search/datepicker-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { selectStyles } from '@/utils/select';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { CreateFormButton, DeleteFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import { DataTableColumn } from 'mantine-datatable';
import RegisterButton from '@/components/common/datatable/register-button';
import CheckModal from '@/components/common/modal/check-modal';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateMailTemplateRequestSchema, UpdateMailTemplateRequestSchema, CreateMailTemplateReqDTO, UpdateMailTemplateReqDTO } from '@/types/apps/ict-advisory-system/sending-mail/schema';
import LoadingDialog from '@/components/common/form/Loading';

interface MailTemplateFormProps {
    templateModal: boolean;
    setTemplateModal: (modal: boolean) => void;
}

const defaultFormData: CreateMailTemplateReqDTO & UpdateMailTemplateReqDTO = {
    // mailTemplateId: 0,
    title: '',
    content: '',
}

const MailTemplateForm = ({ templateModal, setTemplateModal }: MailTemplateFormProps) => {


    const { postGetMailTemplates, postGetMailTemplate, postCreateMailTemplate, postUpdateMailTemplate, postDeleteMailTemplate } = useApiAdvisorySystem();

    const [manageModal, setManageModal] = useState<boolean>(false);
    const [mailTemplateId, setMailTemplateId] = useState<number>(0);
    const [isEdit, setIsEdit] = useState<boolean>(false);


    const [mailTemplates, setMailTemplates] = useState<MailTemplate[]>([]);
    const [mailTemplate, setMailTemplate] = useState<MailTemplate>({} as MailTemplate);
    const [page, setPage] = useState(1);
    const pageSize = 10

    const [totalRecords, setTotalRecords] = useState(0);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateMailTemplateReqDTO | UpdateMailTemplateReqDTO>({
        resolver: zodResolver(isEdit ? (UpdateMailTemplateRequestSchema as any) : (CreateMailTemplateRequestSchema as any)),
        defaultValues: defaultFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
        }
    );


    const fetchMailTemplates = async () => {
        try {
            const response = await postGetMailTemplates(page - 1, pageSize);
            setMailTemplates(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };
   
    const handleGetMailTemplate = async (mailTemplateId: number) => {

        const request: GetMailTemplateRequest = {
            mailTemplateId: mailTemplateId
        }

        try {
            const response = await postGetMailTemplate(request);
            setMailTemplate(response);
            setValue('title', response.title);
            setValue('content', response.content);
        } catch (error) {
            console.log('Error:', error);
        }

        setManageModal(true);
    }

    const handleCreateTemplate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);
        
        const request: CreateMailTemplateRequest = {
            title: mailTemplate.title,
            content: mailTemplate.content
        }

        try {
            await postCreateMailTemplate(request);
            fetchMailTemplates();
        } catch (error) {
            console.log('Error:', error);
        }

        handleCloseManageModal();
        setIsLoading(false);
    }

    const handleUpdateTemplate = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const request: UpdateMailTemplateRequest = {
            mailTemplateId: mailTemplate.mailTemplateId,
            title: mailTemplate.title,
            content: mailTemplate.content
        }

        try {
            await postUpdateMailTemplate(request);
            fetchMailTemplates();
        } catch (error) {
            console.log('Error:', error);
        }

        handleCloseManageModal();
        setIsLoading(false);
    }

    const handleDeleteTemplate = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request: DeleteMailTemplateRequest = {
            mailTemplateId: mailTemplateId
        }

        try {
            await postDeleteMailTemplate(request);
            fetchMailTemplates();
        } catch (error) {
            console.log('Error:', error);
        }

        setIsLoading(false);
    }

    const handleCreateModal = () => {
        setManageModal(true);
        setIsEdit(false);
    }
    
    const handleUpdateModal = (row: MailTemplate) => {
        setMailTemplateId(row.mailTemplateId);
        setIsEdit(true);
        handleGetMailTemplate(row.mailTemplateId);
    }

    const handleDeleteModal = () => {
        handleDeleteTemplate();
    }

    const handleCloseManageModal = () => {
        resetData();
        reset(defaultFormData);
    }

    const resetData = () => {
        setMailTemplateId(0);
        setManageModal(false);
        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);

        setTimeout(() => {
            setMailTemplate({} as MailTemplate);
            setIsEdit(false);
        }, 200);
    }

    useEffect(() => {
        fetchMailTemplates();
    }, []);

    const columns = [
        {
            accessor: 'title',
            title: '제목',
            width: 100,
            textAlign: 'center',
            render: (row: MailTemplate) => (
                <div className="whitespace-pre-wrap break-words text-left">
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'content',
            title: '내용',
            width: 150,
            textAlign: 'center',
            render: (row: MailTemplate) => (
                <div className="whitespace-pre-wrap break-words text-left">
                    {row.content}
                </div>
            ),
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (row: MailTemplate) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {
                        setMailTemplateId(row.mailTemplateId);
                        setIsDeleteModalOpen(true);
                    }} />
                    <EditButton text="수정" onClick={() => handleUpdateModal(row)} />
                </div>
            )
        },
    ] as DataTableColumn<MailTemplate>[];

    return (
        <>
            <div className="panel mt-0">
                <Transition appear show={templateModal} as={Fragment}>
                    <Dialog as="div" open={templateModal} onClose={() => setTemplateModal(false)}>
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

                                    <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        
                                        <ModalCloseButton handleCloseModal={() => setTemplateModal(false)} />
                                        
                                        <ModalTitle title="메일 템플릿 관리" />
                                        
                                        <div className="mb-4">
                                            <RegisterButton onClick={handleCreateModal} />
                                        </div>

                                        <DataTableWrapper columns={columns} data={mailTemplates} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={manageModal} as={Fragment}>
                    <Dialog as="div" open={manageModal} onClose={handleCloseManageModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        
                                        <ModalCloseButton handleCloseModal={handleCloseManageModal} />
                                        
                                        <ModalTitle title="메일 템플릿 관리" />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="제목"
                                                value={mailTemplate?.title}
                                                onChange={(e) => {
                                                    setMailTemplate({...mailTemplate, title: e.target.value });
                                                    setValue('title', e.target.value);
                                                }}
                                                maxLength={300}
                                                error={errors.title?.message}
                                            />
                                            
                                            <FormField.TextArea
                                                label="내용"
                                                value={mailTemplate?.content}
                                                onChange={(e) => {
                                                    setMailTemplate({...mailTemplate, content: e.target.value });
                                                    setValue('content', e.target.value);
                                                }}
                                                rows={10}
                                                maxLength={1300}
                                                error={errors.content?.message}
                                            />

                                            <div className="flex justify-end gap-2">
                                                <ListFormButton text="목록" type="button" onClick={handleCloseManageModal} />
                                                {isEdit ? (
                                                    <UpdateFormButton text="수정" type="submit" />
                                                ) : (
                                                    <CreateFormButton text="등록" type="submit" />
                                                )}
                                            </div>
                                        </form>

                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateTemplate} type="create" />
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateTemplate} type="update" />
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteModal} type="delete" />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default MailTemplateForm;
