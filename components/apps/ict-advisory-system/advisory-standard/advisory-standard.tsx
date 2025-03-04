'use client';

import { Dialog, TabGroup, Tab, Transition, TabPanel, TabPanels, TabList } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import IconX from '@/components/icon/icon-x';
import { GetContentsResponse } from '@/types/advisorySystem/types';
import { IconSearch } from '@tabler/icons-react';
import HeaderPreview from '@/components/layouts/headerPreview';
import { FormField } from '@/components/common/form/FormField';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

const defaultValue = {
    cateId: 0,
    cateNm: '',
    content: '',
    updatedDate: '',
    updater: '',
};

const menuTabs = [
    { label: '개요', value: '개요' },
    { label: '자문구분 및 유형', value: '자문구분 및 유형' },
    { label: '표준활용가이드', value: '표준활용가이드' },
];

const headerMenu = [
    {
        label: 'ICT 표준자문',
    },
    {
        label: '자문사례',
    },
    {
        label: '자문신청/조회',
    },
    {
        label: '자문전문가',
    },
    {
        label: '알림마당',
    },
];

const AdvisoryStandard = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [contentCodes, setContentCodes] = useState<GetContentsResponse[]>([]);
    const [formData, setFormData] = useState(defaultValue);
    const [modalKey, setModalKey] = useState(0);

    const { postCreateContent, postGetContents, postGetContent } = useApiAdvisorySystem();

    const fetchContentCodes = async () => {
        try {
            const data = await postGetContents();
            setContentCodes(data);
        } catch (err) {
            console.log({ err });
        }
    };

    useEffect(() => {
        fetchContentCodes();
    }, []);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const onOpenDetailContent = async (cateId: number) => {
        setModal1(true);
        setModal2(false);

        const request = {
            cate: cateId,
        };

        try {
            const response = await postGetContent(request);
            setFormData(response);
        } catch (error) {
            console.error('Error GetContent:', error);
        }
    };

    const onOpenPreviewContentVersion = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;
        console.log(editorContent);
        setModal2(true);
    };

    const handleUpdateContent = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            cate: formData.cateId,
            content: formData.content,
        };

        try {
            await postCreateContent(request);
            setModal1(false);
            setFormData(defaultValue);
            fetchContentCodes();
        } catch (error) {
            console.error('Error UpdateContent:', error);
        }
    };

    return (
        <>
            <div className="panel mt-6">
                <div className="datatables mt-6">
                    <DataTable<GetContentsResponse>
                        className="table-hover whitespace-nowrap"
                        records={contentCodes}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'cateNm',
                                title: '카테고리명',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                textAlign: 'center',
                                render: (record: GetContentsResponse) => (
                                    <div className="flex h-full items-center justify-center">
                                        <button onClick={() => onOpenDetailContent(record.cateId)} type="button" className="tta-btn tta-btn--sm tta-btn-primary">
                                            수정
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        minHeight={250}
                        withTableBorder={true}
                    />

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
                                <div className="flex h-[100%] min-h-screen items-center justify-center px-4">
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
                                            <>
                                                <ModalCloseButton handleCloseModal={() => setModal1(false)} />
                                                <ModalTitle title="사이트 수정" />
                                                {/* <h2 className="mb-4 text-xl font-bold">사이트 수정</h2> */}
                                                <div className="mt-6 rounded border border-gray-300 bg-white p-4">
                                                    {formData.cateId > 0 && (
                                                        <div className="">
                                                            <FormField.Input label="카테고리ID" name="cateId" value={formData.cateId} readOnly count={false} />
                                                            <FormField.Input label="카테고리명" name="cateNm" value={formData.cateNm} readOnly count={false} />
                                                            <FormField.Input label="수정자" name="updater" value={formData.updater} readOnly count={false} />
                                                            <FormField.WebEditor
                                                                label="내용"
                                                                name="content"
                                                                value={formData.content}
                                                                readOnly
                                                                site=""
                                                                editorConfig={{
                                                                    id: 'content',
                                                                    initData: formData.content,
                                                                }}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap justify-end gap-2">
                                                    <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={onOpenPreviewContentVersion}>
                                                            미리보기
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleUpdateContent}>
                                                            수정
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal1(false)}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>

                    <Transition appear show={modal2} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal2}
                            onClose={() => {
                                setModal2(false);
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
                                                            <button className="border bg-black px-4 py-1 text-sm text-white hover:bg-slate-600 hover:text-white">
                                                                ICT 표준화
                                                            </button>
                                                            <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                표준화 활동
                                                            </button>
                                                            <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                표준화 지원
                                                            </button>
                                                            <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                지식 플랫폼
                                                            </button>
                                                            <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                고객센터
                                                            </button>
                                                        </div>

                                                        <div className="ml-auto">
                                                            <IconSearch />
                                                        </div>
                                                    </div>
                                                </div>
                                                {(formData.cateNm === "개요" || formData.cateNm === "자문구분 및 유형" || formData.cateNm === "표준활용가이드") && (
                                                    <TabGroup className="panel" defaultIndex={menuTabs.findIndex((item) => item.label.replace(" ", '') === formData.cateNm.replace(" ", ''))}>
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
                                                                                    if (item.label.replace(" ", '') !== formData.cateNm.replace(" ", '')) {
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
                                                                        <div className="ml-4 h-[40rem] flex-1 border border-gray-300 p-4 overflow-y-auto">
                                                                            <h2 className="mb-2 font-semibold text-gray-700">{item.label}</h2>
                                                                            <div
                                                                                className="text-sm leading-relaxed text-gray-600"
                                                                                dangerouslySetInnerHTML={{ __html: formData?.content || '' }}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </TabPanel>
                                                            ))}
                                                        </TabPanels>
                                                    </TabGroup>
                                                )} */}
                                                {(formData.cateNm === '개요' || formData.cateNm === '자문구분 및 유형' || formData.cateNm === '표준활용가이드') && (
                                                    <div>
                                                        <HeaderPreview menuItems={headerMenu} bgColor={'bg-[#003675]'} />
                                                        <div className="flex items-center pb-10 pt-6 text-gray-600">
                                                            <div className="flex items-center gap-2 px-2">
                                                                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-3 w-3">
                                                                    <path d="M0 20V6.66667L9 0L18 6.66667V20H11.25V12.2222H6.75V20H0Z" fill="currentColor"></path>
                                                                </svg>
                                                                <span className="text-[15px] leading-[22.5px]">홈</span>
                                                            </div>
                                                            <span className="mx-2 text-gray-400">&gt;</span>
                                                            <span className="flex items-center gap-2 px-2 text-[15px] leading-[22.5px] underline underline-offset-4">{formData.cateNm}</span>
                                                        </div>
                                                        <div className="flex">
                                                            <div className="w-full flex-1">
                                                                <div className="flex">
                                                                    <div className="w-[275px]">
                                                                        <aside>
                                                                            <p className="bg-[#003675] p-[15px] text-[24px] font-bold text-white">ICT 표준자문</p>
                                                                            <ul className="text-[17px]">
                                                                                {menuTabs.map((item, i) => (
                                                                                    <li
                                                                                        key={i}
                                                                                        className={`${
                                                                                            formData?.cateNm.replace(/ /g, '') === item.label.replace(/ /g, '')
                                                                                                ? 'border-b-[3px] border-[#003675] bg-[#eef2f7] text-[#003675]'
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
                                                                        <div
                                                                            className="text-sm leading-relaxed text-gray-600"
                                                                            dangerouslySetInnerHTML={{
                                                                                __html:
                                                                                    formData?.content?.replace(
                                                                                        /src="\/api\/v1\/cnsut\/web-editor/g,
                                                                                        `src="${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/cnsut/web-editor`
                                                                                    ) || '',
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                                {formData.cateNm !== '개요' && formData.cateNm !== '자문구분 및 유형' && formData.cateNm !== '표준활용가이드' && (
                                                    <div className="mt-10 flex">
                                                        <div className="h-[40rem] flex-1 overflow-y-auto border border-gray-300 px-4 pb-4">
                                                            <div className="text-sm leading-relaxed text-gray-600" dangerouslySetInnerHTML={{ __html: formData?.content || '' }} />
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
                </div>
            </div>
        </>
    );
};

export default AdvisoryStandard;
