'use client';

import IconX from '@/components/icon/icon-x';

import { Fragment, useEffect, useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMainManagerContent, GetMainManagerResponse } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { DeleteMainManagerRequest, GetMainManagerRequest, GetMainManagersRequest } from '@/types/advisorySystem/parameters';
import { TextFilter } from '@/components/common/search/text-filter';
import SearchFilter from '@/components/common/search/search-form';
import { UnderlineButton } from '@/components/common/datatable/button';
import { FormField } from '@/components/common/form/FormField';
import FileAttachmentForm from '@/components/common/form/FileAttachmentForm';

import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, UpdateFormButton, ListFormButton, DeleteFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';

interface MainManagerTabProps {
    type: number | null;
}

const type_config = [
    { label: "전체", value: '', hidden: true},
    { label: 'TTA ICT 표준활용정석', value: '1021' },
    { label: '메인화면 동영상', value: '1022' },
]


const defaultFilters = {

}

let fixedFilters = defaultFilters

const MainManagerTab = ({ type }: MainManagerTabProps) => {

    const { getMainManagers, getMainManager, deleteMainManager, getDownloadMainFile } = useApiAdvisorySystem();

    const [mainManagerData, setMainManagerData] = useState<GetMainManagerContent[]>([])
    const [totalRecords, setTotalRecords] = useState<number>(0)

    const [page, setPage] = useState<number>(1)
    const pageSize = 10

    const [filters, setFilters] = useState(defaultFilters)

    const [modal, setModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState<GetMainManagerResponse>({} as GetMainManagerResponse);
    const [files, setFiles] = useState<any>([]);

    // const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    // const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBannerId, setSelectedBannerId] = useState<number>(0);

    const handleGetMainManagers = async () => {

        const request: GetMainManagersRequest = {
            type: type,
        }

        try {
            const response = await getMainManagers(request, page-1, pageSize);
            setMainManagerData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error(error);
        }
    }


    const handleGetMainManager = async (bannerId : number) => {
        setIsEdit(true);
        setSelectedBannerId(bannerId);

        const request: GetMainManagerRequest = {
            bannerId: bannerId,
        };

        try {
            const response = await getMainManager(request);
            setFormData(response);
            
            // mainBannerFileInfos가 존재할 경우 파일 목록 설정
            if (response.mainBannerFileInfos && response.mainBannerFileInfos.length > 0) {
                const fileList = response.mainBannerFileInfos.map(file => ({
                    fileId: file.fileId,
                    fileName: file.fileName,
                }));
                setFiles(fileList);
            }
        } catch (error) {
            console.error(error);
        };

        setModal(true);
    }

    const handleDeleteMainManager = async (bannerId: number) => {
        const request: DeleteMainManagerRequest = {
            bannerId: bannerId,
        };

        try {
            await deleteMainManager(request);
        } catch (error) {
            console.error(error);
        }
        handleCloseModal();
        handleGetMainManagers();
    }

    const handleCloseModal = () => {
        setModal(false)
        setFormData({} as GetMainManagerResponse)
        setFiles([])
    }

    const handleFileDownload = async (file: any) => {
        if (file.fileId) {
            const response = await getDownloadMainFile(file.fileId);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = file.fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        }
    };

    const handleCreate = () => {
        console.log('create');
        handleCloseModal();
        setIsCreateModalOpen(false);
    }
    
    const handleEditBanner = () => {
        console.log('edit');
        handleCloseModal();
        setIsUpdateModalOpen(false);
        setSelectedBannerId(0); // closeModal에 넣으면 안됨
    }

    const handleDeleteBanner = () => {
        console.log('delete');
        handleCloseModal();
        handleDeleteMainManager(selectedBannerId);
        setIsDeleteModalOpen(false);
        setSelectedBannerId(0);
    }

    // const handleInputChange = (e: any) => {
    //     const { id, value } = e.target;
    //     setFormData((prev) => ({ ...prev, [id]: value }));
    // };

    // const handleRadioChange = (value: string) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         activeFlag: value,
    //     }));
    // };

    // const handleSetFileDeleteIds = (fileId: number) => {
    //     setDeleteFileIds([...deleteFileIds, fileId]);
    //     setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    // };








    useEffect(() => {
        handleGetMainManagers();
    }, []);

    const handleSearch = () => {
        fixedFilters = {
            // title: filters.title,
        };

        setPage(1);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
    };

    const columns = [
        {
            accessor: 'rowNum',
            title: '순번',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '제목',
            width: 150,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-left">
                    <UnderlineButton onClick={() => handleGetMainManager(record.bannerId)} text={record.title}/>
                </div>
            ),
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 100,
            textAlign: 'center',
            render: (record) => (
                <div className="text-center">
                    {record.createdDate.split('T')[0]}
                </div>
            ),
        }
    ] as DataTableColumn<GetMainManagerContent>[]

    return (
        <div className="panel mt-6">
            <>
                {/* <SearchFilter
                    onSearch={handleSearch}
                    onReset={resetFilters}
                    initialFilters={defaultFilters}
                >
                    <TextFilter
                        label="임시"
                        value={filters}
                        onChange={(value) => setFilters({ ...filters, title: value })}
                        placeholder="임시"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter> */}



                {/* <RegisterButton onClick={() => setModal(true)} /> */}

                <DataTableWrapper
                    columns={columns}
                    data={mainManagerData}
                    totalRecords={totalRecords}
                    pageSize={pageSize}
                    page={page}
                    onPageChange={setPage}
                />


                        
                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={handleCloseModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={handleCloseModal}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>

                                        <div className="p-5">
                                            {/* <FormField.Select
                                                label="구분값"
                                                name="type"
                                                options={type_config}
                                                // onChange={(e) => {
                                                //     handleInputChange(e);
                                                // }}
                                                value={!isEdit ? type : type_config.find(item => item.label === formData.typeName)?.label}
                                            /> */}
                                            <FormField.Input
                                                label="구분값"
                                                name="type"
                                                value={(!isEdit ? type?.toString() : type_config.find(item => item.label === formData.typeName)?.label) || ''}
                                                readOnly
                                            />

                                            <FormField.Input
                                                label="배너명"
                                                id="title"
                                                value={formData.title}
                                                // onChange={(e) => {
                                                //     handleInputChange(e);
                                                // }}
                                                readOnly
                                            />

                                            <FormField.Radio
                                                label="활성화 여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                // onChange={(e) => {
                                                //     handleRadioChange(e);
                                                // }}
                                                readOnly
                                            />

                                            <FileAttachmentForm
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={false}
                                                required={true}
                                                downloadHandler={handleFileDownload}
                                                isView={true}
                                            />
                                            
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                {!isEdit && (
                                                    <CreateFormButton
                                                        type="button"
                                                        text="등록"
                                                        onClick={() => {
                                                            setIsCreateModalOpen(true);
                                                        }}
                                                    />
                                                )}
                                                
                                                {isEdit && (
                                                    <UpdateFormButton
                                                        type="button"
                                                        text="수정"
                                                        onClick={() => {
                                                            setIsUpdateModalOpen(true);
                                                        }}
                                                    />
                                                )}

                                                {isEdit && (
                                                    <DeleteFormButton
                                                        type="button"
                                                        text="삭제"
                                                        onClick={() => {
                                                            setSelectedBannerId(formData.bannerId);
                                                            setIsDeleteModalOpen(true);
                                                        }}
                                                    />
                                                )}

                                                <ListFormButton
                                                    type="button"
                                                    text="목록"
                                                    onClick={() => setModal(false)}
                                                />

                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 등록 확인 모달 */}
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditBanner} type="update" />

                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        if (selectedBannerId) {
                            handleDeleteBanner();
                            setIsDeleteModalOpen(false);
                        }
                    }}
                    type="delete"
                />
            </>
        </div>
    );
};

export default MainManagerTab;
