'use client';

import IconSearch from '@/components/icon/icon-search';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { ContentCode, ContentDetail, ContentVersion } from '@/types/portals/types';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';

const rowData = [
    { turn: 1, siteID: 'intro', sitename: '인사말' },
    { turn: 2, siteID: 'current', sitename: '표준화현황' },
    { turn: 3, siteID: 'Navigation', sitename: '오시는 길' },
    { turn: 4, siteID: 'Email', sitename: '이메일 무단 수집 거부' },
];

const rowData2 = [
    { turn: 5, date: '2024.10.10', siteName: 'TTA대표홈페이지', author: '김00' },
    { turn: 4, date: '2024.10.02', siteName: 'TTA대표홈페이지', author: '김00' },
    { turn: 3, date: '2024.08.31', siteName: 'TTA대표홈페이지', author: '이00' },
    { turn: 2, date: '2024.06.03', siteName: 'TTA대표홈페이지', author: '이00' },
    { turn: 1, date: '2024.04.18', siteName: 'TTA대표홈페이지', author: '이00' },
];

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
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const { toast } = useToast();
    const [selectedRecord, setSelectedRecord] = useState<{ siteID: string; sitename: string } | null>(null);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [contentCodes, setContentCodes] = useState<ContentCode[]>([]);
    const [contentVersions, setContentVersions] = useState<ContentVersion[]>([]);
    const [contentDetail, setContentDetail] = useState<ContentDetail | null>(null);
    const [formData, setFormData] = useState(defaultValue);
    const [modalKey, setModalKey] = useState(0);

    const { postGetContentCodes, postGetContentCurrent, postUpdateContent, postContentVersions, postContentDetail } = useApiPortals();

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
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    useEffect(() => {
        let previousContent = '';
        // Function to capture value on changes
        const handleValueChange = () => {
            const content = (window as any).DEXT5?.getBodyValue('my-editor');
            if (content !== previousContent) {
                previousContent = content; // Update the previous content
                // console.log({ content });
                setFormData((prev) => ({ ...prev, content }));
            }
        };

        // Add a periodic check to simulate `onChange`
        const interval = setInterval(() => {
            handleValueChange();
        }, 500);

        return () => clearInterval(interval); // Clean up on unmount
    }, []);

    const onOpenDetailContent = async (contentType: number) => {
        setModal1(true);
        setModal2(false);
        //get content
        try {
            const response = await postGetContentCurrent({ contentType });
            setFormData(response);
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
        setModal2(true);
        try {
            const response = await postContentDetail({ contentId: formData.contentId });
            setContentDetail(response);
        } catch (error) {
            console.error('Error GetContentDetail:', error);
        }
    };

    const handleUpdateContent = async () => {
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
    };

    return (
        <>
            <div className="panel mt-6">
                <div className="datatables mt-6">
                    <DataTable<ContentCode>
                        className="table-hover whitespace-nowrap"
                        records={contentCodes.map((record) => ({ ...record, key: `table-content-${record.contentType}` }))}
                        columns={[
                            {
                                accessor: 'displayOrder',
                                title: '순번',
                                 // sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'contentType',
                                title: '사이트ID',
                                 // sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'contentTypeName',
                                title: '사이트명',
                                 // sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                textAlign: 'center',
                                render: (record: ContentCode) => (
                                    <div className="flex h-full items-center justify-center">
                                        <button onClick={() => onOpenDetailContent(record.contentType)} type="button" className="btn btn-success">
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
                                            <>
                                                <h2 className="mb-4 text-xl font-bold">사이트 수정</h2>
                                                <div className="mt-6 rounded border border-gray-300 bg-white p-4">
                                                    {formData.contentType > 0 && (
                                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">사이트ID</div>
                                                            <input
                                                                type="text"
                                                                defaultValue={formData.contentType}
                                                                className="col-span-5 rounded border border-gray-300 p-2 focus:outline-none"
                                                                readOnly
                                                            />

                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold ">사이트명</div>
                                                            <input
                                                                type="text"
                                                                defaultValue={formData.contentTypeName}
                                                                className="col-span-5 rounded border border-gray-300 p-2 focus:outline-none"
                                                                readOnly
                                                            />

                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">제작자</div>
                                                            <input type="text" defaultValue={formData.creator} className="col-span-5 rounded border border-gray-300 p-2 focus:outline-none" readOnly />

                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">내용</div>
                                                            <div className="col-span-5 w-full rounded border border-gray-300 p-2">
                                                                <DEXT5Editor
                                                                    id="my-editor"
                                                                    initData={formData.content}
                                                                    userCssUrl="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-gov.min.css"
                                                                />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap justify-end gap-2">
                                                    <div className={`mt-8 flex items-center justify-end`}>
                                                        <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal1(false)}>
                                                            목록
                                                        </button>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={onOpenPreviewContentVersion}>
                                                            미리보기
                                                        </button>
                                                        <button type="button" className="btn btn-success ltr:ml-3 rtl:mr-3" onClick={handleUpdateContent}>
                                                            수정
                                                        </button>
                                                    </div>
                                                    <div>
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
                                                                            <Dialog.Panel
                                                                                as="div"
                                                                                className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark "
                                                                            >
                                                                                <div className="w-full">
                                                                                    <div className="flex h-8 w-full items-center bg-gray-200 px-4 text-sm">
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
                                                                                            <button className="rounded-md bg-white px-3 py-1 text-sm text-black">회원가입</button>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div className="w-full">
                                                                                        <div className="mx-auto flex w-full max-w-screen-2xl items-center p-2">
                                                                                            <div className="flex items-center">
                                                                                                <img src="/assets/logo.svg" alt="Logo" className="h-8" />
                                                                                            </div>

                                                                                            <div className="mx-auto flex items-center space-x-2">
                                                                                                <button className="border bg-black px-4 py-1 text-sm text-white hover:bg-slate-600 hover:text-white">
                                                                                                    TTA표준화(가칭)
                                                                                                </button>
                                                                                                <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                                                    표준화서비스(가칭)
                                                                                                </button>
                                                                                                <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                                                    회원사
                                                                                                </button>
                                                                                                <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                                                    발간물
                                                                                                </button>
                                                                                                <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                                                    알림마당
                                                                                                </button>
                                                                                                <button className="border border-gray-400 px-4 py-1 text-sm hover:bg-slate-600 hover:text-white">
                                                                                                    마이페이지
                                                                                                </button>
                                                                                            </div>

                                                                                            <div className="ml-auto">
                                                                                                <IconSearch />
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <TabGroup className="panel">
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
                                                                                                            >
                                                                                                                {item.label}
                                                                                                            </button>
                                                                                                        )}
                                                                                                    </Tab>
                                                                                                ))}
                                                                                            </TabList>
                                                                                        </div>
                                                                                        <TabPanels>
                                                                                            <TabPanel>
                                                                                                {' '}
                                                                                                <div className="mt-4 flex">
                                                                                                    <div className="flex h-48 w-1/5 items-center justify-center border border-gray-300 bg-gray-200 font-semibold text-gray-500">
                                                                                                        이미지 영역
                                                                                                    </div>

                                                                                                    <div className="ml-4 h-[40rem] flex-1 border border-gray-300 p-4">
                                                                                                        <h2 className="mb-2 font-semibold text-gray-700">{contentDetail?.contentTypeName}</h2>
                                                                                                        <div
                                                                                                            className="text-sm leading-relaxed text-gray-600"
                                                                                                            // dangerouslySetInnerHTML={{ __html: contentDetail?.content || "" }}
                                                                                                            dangerouslySetInnerHTML={{ __html: formData?.content || '' }}
                                                                                                        />
                                                                                                    </div>
                                                                                                </div>
                                                                                            </TabPanel>
                                                                                            <TabPanel>
                                                                                                <div className="mt-4 flex">
                                                                                                    <div className="flex h-48 w-1/5 items-center justify-center border border-gray-300 bg-gray-200 font-semibold text-gray-500">
                                                                                                        이미지 영역
                                                                                                    </div>

                                                                                                    <div className="ml-4 h-[40rem] flex-1 border border-gray-300 p-4">
                                                                                                        <div className="pt-5 text-center text-gray-600">No Data</div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </TabPanel>
                                                                                            <TabPanel>
                                                                                                <div className="mt-4 flex">
                                                                                                    <div className="flex h-48 w-1/5 items-center justify-center border border-gray-300 bg-gray-200 font-semibold text-gray-500">
                                                                                                        이미지 영역
                                                                                                    </div>

                                                                                                    <div className="ml-4 h-[40rem] flex-1 border border-gray-300 p-4">
                                                                                                        <div className="pt-5 text-center text-gray-600">No Data</div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </TabPanel>
                                                                                        </TabPanels>
                                                                                    </TabGroup>
                                                                                </div>
                                                                            </Dialog.Panel>
                                                                        </Transition.Child>
                                                                    </div>
                                                                </div>
                                                            </Dialog>
                                                        </Transition>
                                                    </div>{' '}
                                                </div>
                                            </>
                                            <div>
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
                                                                    <Dialog.Panel
                                                                        as="div"
                                                                        className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark"
                                                                    >
                                                                        {contentDetail && (
                                                                            <>
                                                                                <div className="flex items-center justify-center bg-[#fbfbfb] py-12 dark:bg-[#121c2c]">
                                                                                    <h5 className="text-center text-lg font-bold">기존 {contentDetail.contentTypeName} 불러오기</h5>
                                                                                </div>
                                                                                <div className="flex flex-col items-center text-center">
                                                                                    <div>
                                                                                        <img src="/assets/images/Vector.png" alt="Warning Icon" className="h-14 w-16" />
                                                                                    </div>
                                                                                    <div
                                                                                        className="mt-4 border border-gray-400 px-40 py-8"
                                                                                        dangerouslySetInnerHTML={{ __html: contentDetail.content }}
                                                                                    />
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
                                            <h2 className="mb-4 text-xl font-bold">이전버전 불러오기</h2>
                                            <div className="datatables mt-6">
                                                <DataTable<ContentVersion>
                                                    className="table-hover whitespace-nowrap"
                                                    records={contentVersions?.map((record, index) => ({
                                                        ...record,
                                                        key: `table-version-${record.contentType}`,
                                                        reverseIndex: contentVersions.length - index, // 역순 계산
                                                    }))}
                                                    columns={[
                                                        {
                                                            accessor: 'reverseIndex',
                                                            title: '순번',
                                                            sortable: false,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'createdDate',
                                                            title: '일자',
                                                             // sortable: true,
                                                            textAlign: 'center',
                                                            render: (row) => row.createdDate?.split('T')[0], // 날짜만 추출
                                                        },
                                                        {
                                                            accessor: 'contentTypeName',
                                                            title: '사이트명',
                                                             // sortable: true,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'creator',
                                                            title: '작성자',
                                                             // sortable: true,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'select',
                                                            title: '선택',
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
                                                    ]}
                                                    highlightOnHover
                                                    minHeight={250}
                                                    withTableBorder={true}
                                                />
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

export default SiteManagerListTable;
