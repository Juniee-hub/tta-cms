'use client';

import { UpdateFormButton } from '@/components/common/button/form';
import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import CheckModal from '@/components/common/modal/check-modal';
import IconSearch from '@/components/icon/icon-search';
import IconX from '@/components/icon/icon-x';
import HeaderPreview from '@/components/layouts/headerPreview';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { UpdateCmsContentSchema, UpdateCmsContentType } from '@/types/apps/siteManager/schema';
import { ContentCode, ContentDetail, ContentVersion } from '@/types/portals/types';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DEXT5Editor } from 'dext5editor-react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import 'react-quill/dist/quill.snow.css';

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
};

const SiteManagerListTable = () => {
    const { toast } = useToast();
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [contentCodes, setContentCodes] = useState<ContentCode[]>([]);
    const [contentVersions, setContentVersions] = useState<ContentVersion[]>([]);
    const [contentDetail, setContentDetail] = useState<ContentDetail | null>(null);
    const [formData, setFormData] = useState(defaultValue);
    const [modalKey, setModalKey] = useState(0);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [error, setError] = useState(false);

    const { postGetContentCodes, postGetContentCurrent, postUpdateContent, postContentVersions, postContentDetail } = useApiPortals();

    const { handleSubmit, setValue } = useForm<UpdateCmsContentType>({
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

    const onOpenDetailContent = async (contentType: number) => {
        setModal1(true);
        setModal2(false);
        //get content
        try {
            const response = await postGetContentCurrent({ contentType });
            setFormData(response);
            setValue('contentType', response.contentType);
            setValue('content', response.content);
        } catch (error) {
            console.error('Error GetContent:', error);
        }
        //get content versions
        try {
            const response = await postContentVersions({ contentType });
            setContentVersions(response);
        } catch (error) {
            console.error('Error GetContentVersions:', error);
        }
    };

    const onOpenDetailContentVersion = async (contentId: number) => {
        setModal3(true);
        try {
            const response = await postContentDetail({ contentId });
            setContentDetail(response);
        } catch (error) {
            console.error('Error GetContentDetail:', error);
        }
    };

    const onUpdateDetailContentVersion = async (contentId: number) => {
        try {
            const response = await postContentDetail({ contentId });
            setContentDetail(response);
            setFormData(response);
            setModalKey((prevKey) => prevKey + 1);
        } catch (error) {
            console.error('Error GetContentDetail:', error);
        }
    };

    const onOpenPreviewContentVersion = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;
        setModal2(true);
    };

    const onSubmit = handleSubmit(async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        const validContent = editorContent
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, '')
            .trim();

        if (validContent) {
            setError(false);
            setIsUpdateModalOpen(true);
        } else {
            setError(true);
        }
    });

    const handleUpdateContent = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        try {
            await postUpdateContent({
                contentType: formData.contentType,
                content: formData.content,
            });
            setModal1(false);
            setFormData(defaultValue);
            fetchContentCodes();
            toast({
                title: 'Update content Success',
            });
        } catch (error) {
            console.error('Error UpdateContent:', error);
        }
        setIsUpdateModalOpen(false);
    };

    const site_columns = [
        {
            accessor: 'displayOrder',
            title: '순번',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'contentType',
            title: '사이트ID',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'contentTypeName',
            title: '사이트명',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 50,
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
            width: 100,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0], // 날짜만 추출
        },
        {
            accessor: 'contentTypeName',
            title: '사이트명',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'creator',
            title: '작성자',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'select',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (record: ContentVersion) => (
                <>
                    <div className="flex h-full items-center justify-center">
                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                            <button type="button" className="btn btn-success text-nowrap" onClick={() => onOpenDetailContentVersion(record.contentId)}>
                                선택
                            </button>
                        </div>
                    </div>
                </>
            ),
        },
    ] as DataTableColumn<ContentVersion>[];

    return (
        <>
            <div className="panel mt-6">
                <DataTableWrapper data={contentCodes} columns={site_columns} paginationBool={false} />

                <Transition appear show={modal1} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal1}
                        onClose={() => {
                            setModal1(false);
                            setFormData(defaultValue);
                        }}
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
                                    <Dialog.Panel key={modalKey} as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                        <form onSubmit={onSubmit}>
                                            <h2 className="mb-4 text-xl font-bold">사이트 수정</h2>
                                            <div className="mt-6 rounded border border-gray-300 bg-white p-4">
                                                {formData.contentType > 0 && (
                                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">사이트ID</div>
                                                        <input
                                                            type="text"
                                                            defaultValue={formData.contentType}
                                                            className="col-span-5 cursor-not-allowed rounded border border-gray-300 p-2 text-gray-400 focus:outline-none"
                                                            readOnly
                                                        />

                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold ">사이트명</div>
                                                        <input
                                                            type="text"
                                                            defaultValue={formData.contentTypeName}
                                                            className="col-span-5 cursor-not-allowed rounded border border-gray-300 p-2 text-gray-400 focus:outline-none"
                                                            readOnly
                                                        />

                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">제작자</div>
                                                        <input
                                                            type="text"
                                                            defaultValue={formData.creator}
                                                            className="col-span-5 cursor-not-allowed rounded border border-gray-300 p-2 text-gray-400 focus:outline-none"
                                                            readOnly
                                                        />

                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">내용</div>
                                                        <div className="flex max-w-[calc(100%-136px)] grow flex-col">
                                                            <DEXT5Editor
                                                                id="content"
                                                                name="content"
                                                                initData={formData.content}
                                                                config={{
                                                                    HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/portal/web-editor',
                                                                    ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
                                                                }}
                                                            />
                                                            {error && <span className="mt-1 whitespace-nowrap text-sm text-red-500">{'컨텐츠 내용은 필수 입력값입니다'}</span>}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap justify-end gap-2">
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <button type="button" className="btn btn-success" onClick={onOpenPreviewContentVersion}>
                                                        미리보기
                                                    </button>
                                                    <UpdateFormButton type="submit" />
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-dark gap-2"
                                                        onClick={() => {
                                                            setModal1(false);
                                                            setError(false);
                                                            setFormData(defaultValue);
                                                        }}
                                                    >
                                                        목록
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                        <h2 className="mb-4 text-xl font-bold">이전버전 불러오기</h2>
                                        <DataTableWrapper data={contentVersions} columns={version_columns} paginationBool={false} />
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={() => handleUpdateContent()} type="update" />

                <Transition appear show={modal2} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal2}
                        onClose={() => {
                            setModal2(false);
                            setContentDetail(null);
                        }}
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
                                            {/* <div className="flex h-8 w-full items-center bg-gray-200 px-4 text-sm">
                                                <span>https://www.tta.co.kr/미리보기</span>
                                                <div className="ml-auto cursor-pointer text-orange-500">
                                                    <button onClick={() => setModal2(false)} className="mt-2">
                                                        <IconX />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-end bg-gray-400 p-2">
                                                <div className="flex items-center space-x-4">
                                                    <button className="rounded-md bg-black px-3 py-1 text-sm text-white">로그인</button>
                                                </div>
                                            </div>

                                            <div className="w-full">
                                                <div className="mx-auto flex w-full max-w-screen-2xl items-center p-2">
                                                    <div className="flex items-center">
                                                        <img src="/assets/logo.svg" alt="Logo" className="h-8" />
                                                    </div>

                                                    <div className="mx-auto flex items-center space-x-2">
                                                        <button className="border bg-black px-4 py-1 text-sm text-white hover:bg-slate-600 hover:text-white">ICT 표준화</button>
                                                        <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">표준화 활동</button>
                                                        <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">표준화 지원</button>
                                                        <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">지식 플랫폼</button>
                                                        <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">고객센터</button>
                                                    </div>

                                                    <div className="ml-auto">
                                                        <IconSearch />
                                                    </div>
                                                </div>
                                            </div>
                                            {(formData.contentTypeName === '인사말' || formData.contentTypeName === '표준화현황') && (
                                                <TabGroup className="panel" defaultIndex={menuTabs.findIndex((item) => item.label.replace(' ', '') === formData.contentTypeName.replace(' ', ''))}>
                                                    <div className="overflow-x-auto">
                                                        <TabList className="mt-3 flex flex-nowrap">
                                                            {menuTabs.map((item, i) => (
                                                                <Tab as={Fragment} key={`tab-ict-${i}`}>
                                                                    {({ selected }) => (
                                                                        <button
                                                                            className={`
                                                                                ${selected ? 'bg-[#014693] text-white' : 'border border-[#e0e6ed] bg-white text-black'}
                                                                                ${i === 0 ? 'rounded-l-lg' : ''} 
                                                                                ${i === menuTabs.length - 1 ? 'rounded-r-lg' : ''}
                                                                                w-full p-2 text-center text-sm font-medium
                                                                            `}
                                                                            onClick={(e) => {
                                                                                if (item.label.replace(' ', '') !== formData.contentTypeName.replace(' ', '')) {
                                                                                    e.preventDefault();
                                                                                }
                                                                            }}
                                                                        >
                                                                            {item.label}
                                                                        </button>
                                                                    )}
                                                                </Tab>
                                                            ))}
                                                        </TabList>
                                                    </div>
                                                    <TabPanels>
                                                        {menuTabs.map((item, i) => (
                                                            <TabPanel key={`panel-${i}`}>
                                                                <div className="mt-4 flex">
                                                                    <div className="ml-4 h-[40rem] flex-1 overflow-y-auto border border-gray-300 p-4">
                                                                        <h2 className="mb-2 font-semibold text-gray-700">{formData?.contentTypeName}</h2>
                                                                        <div className="text-sm leading-relaxed text-gray-600" dangerouslySetInnerHTML={{ __html: formData?.content || '' }} />
                                                                    </div>
                                                                </div>
                                                            </TabPanel>
                                                        ))}
                                                    </TabPanels>
                                                </TabGroup>
                                            )} */}
                                            {(formData.contentTypeName === '인사말' || formData.contentTypeName === '표준화현황') && (
                                                <div>
                                                    <HeaderPreview menuItems={headerMenu} bgColor={'bg-[#0053a0]'} />
                                                    <div className="flex h-[115px] w-full items-center bg-cover bg-center" style={{ backgroundImage: `url(/assets/images/sub-banner-01.png)` }}>
                                                        <div className="pl-4 text-white">
                                                            <h1 className="w-ful text-left text-[44px] font-bold">ICT 표준화</h1>
                                                        </div>
                                                    </div>
                                                    <div className="mt-10 flex">
                                                        <div className="flex-1">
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
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={modal3} as={Fragment}>
                    <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        {contentDetail && (
                                            <>
                                                <div className="flex items-center justify-center bg-[#fbfbfb] py-12 dark:bg-[#121c2c]">
                                                    <h5 className="text-center text-lg font-bold">기존 {contentDetail.contentTypeName} 불러오기</h5>
                                                </div>
                                                <div className="flex flex-col items-center text-center">
                                                    <div>
                                                        <img src="/assets/images/Vector.png" alt="Warning Icon" className="h-14 w-16" />
                                                    </div>
                                                    <div className="mt-4 border border-gray-400 px-40 py-8" dangerouslySetInnerHTML={{ __html: contentDetail.content }} />
                                                </div>
                                            </>
                                        )}
                                        <div className="my-4 flex items-center justify-center gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-outline-dark gap-2"
                                                onClick={() => {
                                                    setModal3(false);
                                                }}
                                            >
                                                아니오
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-dark gap-2"
                                                onClick={() => {
                                                    setModal3(false);
                                                    // contentDetail.contentId 유효한지 확인
                                                    if (contentDetail?.contentId) {
                                                        onUpdateDetailContentVersion(contentDetail.contentId);
                                                    } else {
                                                        console.error('Invalid contentId');
                                                    }
                                                }}
                                            >
                                                예
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </>
    );
};

export default SiteManagerListTable;
