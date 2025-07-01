'use client';

import { ListFormButton, UpdateFormButton, PreviewButton, DeleteFormButton, CreateFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import { ModalTitle } from '@/components/common/title/modal-title';
import HeaderPreview from '@/components/layouts/headerPreview';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { UpdateCmsContentSchema, UpdateCmsContentType } from '@/types/apps/siteManager/schema';
import { ContentCode, ContentDetail, ContentVersion, GetContent } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import 'react-quill/dist/quill.snow.css';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import LoadingDialog from '@/components/common/form/Loading';
import { format } from 'date-fns';

const menuTabs = [
    {
        label: '인사말',
    },
    {
        label: '연간 표준화 일정',
    },
    {
        label: '  표준화 현황',
    },
];

const headerMenu = [
    {
        label: 'ICT 표준화',
    },
    {
        label: '표준화 활동',
    },
    {
        label: '표준화 지원',
    },
    {
        label: '지식 플랫폼',
    },
    {
        label: '고객센터',
    },
];

const defaultValue = {
    contentType: 0,
    contentTypeName: '',
    contentName: '',
    contentId: 0,
    content: '',
    createdDate: '',
    creator: '',
    creatorNm: '',
};

const SiteManagerListTable = () => {
    const { toast } = useToast();
    const [SiteManageModal, setSiteManageModal] = useState(false);
    const [previewModal, setPreviewModal] = useState(false);
    const [PastVersionLoadModal, setPastVersionLoadModal] = useState(false);
    const [contentCodes, setContentCodes] = useState<ContentCode[]>([]);
    const [contentVersions, setContentVersions] = useState<ContentVersion[]>([]);
    const [contentDetail, setContentDetail] = useState<ContentDetail | null>(null);
    const [formData, setFormData] = useState(defaultValue);
    const [modalKey, setModalKey] = useState(0);

    const [selectedContentVersionId, setSelectedContentVersionId] = useState<number>(0);

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [contentPage, setContentPage] = useState<number>(0);
    const [contentPageTotal, setContentPageTotal] = useState<number>(0);
    const [contentPageList, setContentPageList] = useState<GetContent[]>([]);
    const [resetKey, setResetKey] = useState<number>(0);

    const { postGetContentCodes, postGetContentCurrent, postUpdateContent,updateContent,
         postContentVersions, postContentDetail, postDeleteContent, postGetContents,getContent ,deleteContent} = useApiPortals();

    const [contentType, setContentType] = useState<number>(0);

    const { handleSubmit, setValue, formState: { errors }, reset } = useForm<UpdateCmsContentType>({
        resolver: zodResolver(UpdateCmsContentSchema),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchContentCodes = async () => {
        try {
            const data = await postGetContentCodes();
            setContentCodes(data);
        } catch (err) {
            console.log({ err });
        }
    };

    useEffect(() => {
        fetchContentCodes();
    }, []);

    useEffect(() => {
        searchContentPage();
    }, [contentPage]);

    const searchContentPage = useCallback(async () => {
        try {
            const response = await postGetContents({ contentType:31, page: contentPage, size: 10 });
            // console.log(response);
            setContentPageList(response.content);
            setContentPageTotal(response.totalElements);
        } catch (error) {
            console.log('Error GetContent:', error);
        }
    }, [contentPage]);

    const onOpenDetailContent = async (contentType: number) => {
        setContentType(contentType);
        try {
            const response = await postGetContentCurrent({ contentType });
            setFormData(response);
            setValue('contentType', response.contentType);
            setValue('content', response.content);
            if(contentType === 31) {
                searchContentPage();
                setResetKey((prevKey) => prevKey + 1);
            } 
        } catch (error) {
            console.log('Error GetContent:', error);
        }
        //get content versions
        try {
            const response = await postContentVersions({ contentType });
            setContentVersions(response);
        } catch (error) {
            console.log('Error GetContentVersions:', error);
        }

        setSiteManageModal(true);

    };

    const onOpenDetailContentVersion = useCallback(async (contentId: number) => {
        try {
            if(contentType === 31) {
                const response = await getContent({ contentId });
                setFormData(response);
                reset(response);
                setResetKey((prevKey) => prevKey + 1);

            } else {
                const response = await postContentDetail({ contentId });
                setContentDetail(response);
                setPastVersionLoadModal(true);

            }
        } catch (error) {
            console.log('Error GetContentDetail:', error);
        }
    }, [contentType]);

    const handleDeleteContentVersion = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request = {
            contentId: selectedContentVersionId,
        }

        try {
            if(contentType === 31) {
                await deleteContent(request).then(() => {
                    toast({
                        title: '개인정보 처리방침 컨텐츠를 삭제했습니다.',
                    });
                    onOpenDetailContent(31);
                });
            } else {
                await postDeleteContent(request);
            }
            const response = await postContentVersions({ contentType });
            setContentVersions(response);
        } catch (error) {
            console.log('Error DeleteContentVersion:', error);
        }
        setIsLoading(false);
    };

    const onUpdateDetailContentVersion = async (contentId: number) => {
        setIsLoadModalOpen(false);
        setIsLoading(true);
        
        try {
            const response = await postContentDetail({ contentId });
            setContentDetail(response);
            setFormData(response);
            setModalKey((prevKey) => prevKey + 1);
        } catch (error) {
            console.log('Error GetContentDetail:', error);
        }
        
        handleClosePastVersionLoadModal();
        setIsLoading(false);
    };

    const onOpenPreviewContentVersion = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;
        setPreviewModal(true);
    };

    const onSubmit = handleSubmit(async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        const validContent = editorContent
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, '')
            .trim();

        if (previewModal) {

        } else if (validContent) {
            setIsUpdateModalOpen(true);
        } else {
        }
    });

    const handleUpdate = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        try {
            if(formData.contentType === 31) {
                await updateContent({
                    contentType: formData.contentType,
                    content: formData.content,
                    contentId: formData.contentId,
                    contentTypeName: formData.contentName
                });
            } else {
                await postUpdateContent({
                    contentType: formData.contentType,
                    content: formData.content,
                });
                
                onOpenDetailContent(formData.contentType);
            }
            toast({
                title: '컨텐츠를 수정했습니다.',
            });
            
        } catch (error) {
            console.log('Error UpdateContent:', error);
        }
        // handleCloseSiteManageModal();
        // fetchContentCodes();
        setIsLoading(false);
    };

    const handleCreate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        try {
            if(formData.contentType === 31) {
                await postUpdateContent({
                    contentType: formData.contentType,
                    content: formData.content,
                });
            }
            toast({
                title: '컨텐츠를 생성했습니다.',
            });
            onOpenDetailContent(formData.contentType);
        } catch (error) {
            console.log('Error UpdateContent:', error);
        }
        // handleCloseSiteManageModal();
        // fetchContentCodes();
        setIsLoading(false);
    };

    

    const handleCloseSiteManageModal = () => {
        setSiteManageModal(false);
        setTimeout(() => {
            setFormData(defaultValue);
        }, 200);
    };

    const handleClosePreviewModal = () => {
        setPreviewModal(false);
        setTimeout(() => {
            setContentDetail(null);
        }, 200);
    };

    const handleClosePastVersionLoadModal = () => {
        setPastVersionLoadModal(false);
        setTimeout(() => {
            setContentDetail(null);
        }, 200);
    };

    const site_columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        // {
        //     accessor: 'contentType',
        //     title: '사이트ID',
        //     width: 100,
        //     textAlign: 'center',
        // },
        {
            accessor: 'contentTypeName',
            title: '컨텐츠명',
            width: 350,
            textAlign: 'center',
            render: (record: ContentCode) => {
                return <div className="whitespace-pre-wrap break-keep">
                    {record.contentTypeName}
                </div>;
            },
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (record: ContentCode) => (
                <div className="flex justify-center">
                    <EditButton text="수정" onClick={() => onOpenDetailContent(record.contentType)} />
                </div>
            ),
        },
    ] as DataTableColumn<ContentCode>[];

    const version_columns = [
        {
            accessor: 'createdDate',
            title: '일자',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0], // 날짜만 추출
        },
        {
            accessor: 'contentName',
            title: '컨텐츠명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'creatorNm',
            title: '작성자명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'select',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: ContentVersion) => (
                <div className="flex h-full items-center justify-center gap-2">
                    <DeleteFormButton 
                        text="삭제"
                        onClick={() => {
                            setSelectedContentVersionId(record.contentId);
                            setIsDeleteModalOpen(true);
                        }}
                        className="tta-btn tta-btn--sm tta-btn-delete" 
                    />
                    <EditButton text="불러오기" onClick={() => onOpenDetailContentVersion(record.contentId)} className="tta-btn tta-btn--sm tta-btn-secondary" />
                </div>
            ),
        },
    ] as DataTableColumn<ContentVersion>[];


    const content_columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'contentName',
            title: '컨텐츠명',
            width: 150,
            textAlign: 'center',
            
        },
        {
            accessor: 'creatorNm',
            title: '작성자명',
            width: 120,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '생성일자',
            width: 100,
            textAlign: 'center',
            render: (row) => format(row.createdDate, 'yyyy-MM-dd')
        },
        {
            accessor: 'select',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: ContentVersion) => (
                <div className="flex h-full items-center justify-center gap-2">
                    <DeleteFormButton 
                        text="삭제"
                        onClick={() => {
                            setSelectedContentVersionId(record.contentId);
                            setIsDeleteModalOpen(true);
                        }}
                        className="tta-btn tta-btn--sm tta-btn-delete" 
                    />
                    <EditButton text="불러오기" onClick={() => onOpenDetailContentVersion(record.contentId)} className="tta-btn tta-btn--sm tta-btn-secondary" />
                </div>
            ),
        },

    ] as DataTableColumn<GetContent>[];
    return (
        <>
            <div className="panel mt-0">
                <DataTableWrapper data={contentCodes} columns={site_columns} paginationBool={false} />

                <Transition appear show={SiteManageModal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={SiteManageModal}
                        onClose={handleCloseSiteManageModal}
                    >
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
                                    <Dialog.Panel key={modalKey} as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">

                                        <ModalCloseButton handleCloseModal={handleCloseSiteManageModal} />
                                        <ModalTitle title={`${formData.contentTypeName} 컨텐츠 관리`}/>

                                        <form onSubmit={onSubmit} key={resetKey}>
                                            {formData.contentType > 0 && (
                                                <>
                                                    {/* <FormField.Input label="사이트ID" name="contentType" value={formData.contentType} readOnly count={false} /> */}
                                                    <FormField.Input label="컨텐츠명" name="contentName" value={formData.contentName} 
                                                    required={contentType === 31}
                                                    readOnly={contentType !== 31} count={false}
                                                    onChange={(e) => {
                                                        if(contentType === 31) {
                                                            setFormData({ ...formData, contentName: e.target.value });
                                                            setValue('contentName', e.target.value);
                                                        }
                                                    }}
                                                    />

                                                    <FormField.Input label="작성자명" name="creatorNm" value={formData.creatorNm} readOnly count={false} />

                                                    <FormField.WebEditor
                                                        label="내용"
                                                        name="content"
                                                        value={formData.content}
                                                        site="portal"
                                                        editorConfig={{
                                                            id: 'content',
                                                            initData: formData.content,
                                                        }}
                                                        required
                                                        error={errors.content?.message}
                                                        // readOnly
                                                        />
                                                </>
                                            )}
                                            <div className="flex flex-wrap justify-end gap-2 mb-4">
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setSiteManageModal(false);
                                                        setFormData(defaultValue);
                                                    }}
                                                    />

                                                {/* <PreviewButton text="미리보기" onClick={onOpenPreviewContentVersion} /> */}
                                                {formData.contentType === 31 ? (
                                                    <>
                                                        <SecondaryFormButton text="수정" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>
                                                        <CreateFormButton text="등록" type="button" onClick={() => setIsCreateModalOpen(true)}/>
                                                    </>
                                                ):(
                                                    <>
                                                        <UpdateFormButton text="수정" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>
                                                    </>
                                                )}
                                            </div>
                                        </form>

                                        <hr className="mb-4 my-4 border-t border-gray-300" />

                                        {contentType!==31 ? (
                                            <>
                                                <ModalTitle title='이전버전 불러오기'/>
                                                <DataTableWrapper
                                                    data={contentVersions}
                                                    columns={version_columns}
                                                    paginationBool={false}
                                                />
                                            </>
                                        ):(
                                            <>
                                                <ModalTitle title='게시판 목록'/>
                                                <DataTableWrapper
                                                    data={contentPageList}
                                                    columns={content_columns}
                                                    onPageChange={(page) => {
                                                        setContentPage(Math.max(page-1, 0));
                                                    }}
                                                    totalRecords={contentPageTotal}
                                                    page={contentPage+1}
                                                    pageSize={10}
                                                />
                                            </>
                                        )}

                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={previewModal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={previewModal}
                        onClose={handleClosePreviewModal}
                    >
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark ">
                                        <div className="w-full p-[20px]">

                                            <ModalCloseButton handleCloseModal={handleClosePreviewModal} />

                                            {(formData.contentTypeName === '인사말' || formData.contentTypeName === '표준화현황') && (
                                                <div>
                                                    <HeaderPreview menuItems={headerMenu} bgColor={'bg-[#0053a0]'} />
                                                    <div className="flex h-[115px] w-full items-center bg-cover bg-center" style={{ backgroundImage: `url(/cms/assets/images/sub-banner-01.png)` }}>
                                                        <div className="pl-4 text-white">
                                                            <h1 className="w-ful text-left text-[44px] font-bold">ICT 표준화</h1>
                                                        </div>
                                                    </div>
                                                    <div className="mt-10 flex">
                                                        <div className="w-full flex-1">
                                                            <div className="flex">
                                                                <div className="w-[275px]">
                                                                    <aside>
                                                                        <p className="bg-[#0053a0] p-[15px] text-[24px] font-bold text-white">ICT 표준화</p>
                                                                        <ul className="text-[17px]">
                                                                            {menuTabs.map((item, i) => (
                                                                                <li
                                                                                    key={i}
                                                                                    className={`${
                                                                                        formData?.contentTypeName.replace(/ /g, '') === item.label.replace(/ /g, '')
                                                                                            ? 'border-b-[3px] border-[#0053a0] bg-[#eef2f7] text-[#0053a0]'
                                                                                            : 'border-b-[1px] border-[#8c95a1]'
                                                                                    } px-[5px] py-[15px] font-bold`}
                                                                                >
                                                                                    {item.label}
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </aside>
                                                                </div>
                                                                <div className="h-[40rem] flex-1 overflow-y-auto px-4 pb-4">
                                                                    <div className=" text-sm leading-relaxed text-gray-600" dangerouslySetInnerHTML={{ __html: formData?.content || '' }}></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {formData.contentTypeName !== '인사말' && formData.contentTypeName !== '표준화현황' && (
                                                <div>
                                                    <HeaderPreview menuItems={headerMenu} bgColor={'bg-[#0053a0]'} />
                                                    <div className="mt-10 flex">
                                                        <div className="h-[40rem] flex-1 overflow-y-auto px-4 pb-4">
                                                            <div className="text-sm leading-relaxed text-gray-600" dangerouslySetInnerHTML={{ __html: formData?.content || '' }} />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton text="목록" onClick={() => setPreviewModal(false)} />
                                            </div>
                                            
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={PastVersionLoadModal} as={Fragment}>
                    <Dialog as="div" open={PastVersionLoadModal} onClose={handleClosePastVersionLoadModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        
                                        <ModalCloseButton handleCloseModal={handleClosePastVersionLoadModal} />

                                        <ModalTitle title={`기존 ${contentDetail?.contentTypeName} 불러오기`}/>
                                        {contentDetail && (
                                            <>
                                                <div className="flex flex-col items-center text-center">
                                                    {/* <div>
                                                        <img src="/cms/assets/images/Vector.png" alt="Warning Icon" className="h-14 w-16" />
                                                    </div> */}
                                                    <div className="mt-4 border border-gray-400 px-40 py-8" dangerouslySetInnerHTML={{ __html: contentDetail.content }} />
                                                </div>
                                            </>
                                        )}
                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            <ListFormButton onClick={handleClosePastVersionLoadModal} />
                                            <UpdateFormButton text="불러오기" type="button" onClick={() => {
                                                    // contentDetail.contentId 유효한지 확인
                                                    if (contentDetail?.contentId) {
                                                        setIsLoadModalOpen(true);
                                                        // onUpdateDetailContentVersion(contentDetail.contentId);
                                                    } else {
                                                        console.log('Invalid contentId');
                                                        handleClosePastVersionLoadModal();
                                                    }
                                                }}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isLoadModalOpen} onClose={() => setIsLoadModalOpen(false)} onConfirm={() => onUpdateDetailContentVersion(contentDetail?.contentId || 0)} type="etc" title="불러오기 요청 확인" typeText="불러오기 요청 확인"/>
                
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdate} type="update" />
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteContentVersion} type="delete" />
                
                <LoadingDialog isLoading={isLoading} />
            </div>
        </>
    );
};

export default SiteManagerListTable;
