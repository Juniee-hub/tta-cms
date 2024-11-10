'use client';

import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState, Fragment } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Dialog, Transition } from '@headlessui/react';
import IconSearch from '@/components/icon/icon-search';

const rowData = [
    { turn: 1, siteID: 'intro', sitename: '인사말' },
    { turn: 2, siteID: 'current', sitename: '표준화현황' },
    { turn: 3, siteID: 'Navigation', sitename: '오시는 길' },
    { turn: 4, siteID: 'Email', sitename: '이메일 무단 수집 거부' },
];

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
    const [selectedRecord, setSelectedRecord] = useState<{ siteID: string; sitename: string } | null>(null);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);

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

    const [content, setContent] = useState('');

    const handleChange = (value) => {
        setContent(value);
    };

    const handleBackToList = () => {
        setSelectedRecord(null);
    };

    const quillModules = {
        toolbar: [
            [{ header: '1' }, { header: '2' }, { font: [] }],
            [{ size: [] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ align: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ color: [] }, { background: [] }],
            ['link', 'image'],
            ['clean']
        ],
    };

    const quillFormats = [
        'header', 'font', 'size',
        'bold', 'italic', 'underline', 'strike', 'blockquote',
        'align',
        'list', 'bullet',
        'color', 'background',
        'link', 'image'
    ];
    return (
        <div className="panel mt-6">
            {selectedRecord && (
                <>
                    <h2 className="text-xl font-bold mb-4">사이트 수정</h2>
                    <div className="mt-6 p-4 border border-gray-300 rounded bg-white">
                        <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">사이트ID</div>
                            <input
                                type="text"
                                value={selectedRecord.siteID}
                                readOnly
                                className="col-span-5 border border-gray-300 p-2 rounded"
                            />

                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r ">사이트명</div>
                            <input
                                type="text"
                                value={selectedRecord.sitename}
                                readOnly
                                className="col-span-5 border border-gray-300 p-2 rounded"
                            />

                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">제작자</div>
                            <input
                                type="text"
                                defaultValue="김00 (단순표출)"
                                className="col-span-5 border border-gray-300 p-2 rounded"
                            />

                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">내용</div>
                            <div className="col-span-5 border border-gray-300 p-2 rounded h-48">
                                <ReactQuill
                                    value={content}
                                    onChange={handleChange}
                                    modules={quillModules}
                                    formats={quillFormats}
                                    placeholder="내용을 입력하세요..."
                                    style={{ height: '100%', borderRadius: '4px', overflow: 'hidden' }}
                                />
                            </div>

                        </div>
                    </div>
                    <div className="gap-2 flex justify-end flex-wrap">
                        <button className="mt-4 px-4 py-2 border text-black rounded" onClick={handleBackToList}>
                            목록
                        </button>
                        <button className="mt-4 px-4 py-2 border text-black rounded" onClick={() => setModal2(true)}>
                            미리보기
                        </button>
                        <div>
                            <Transition appear show={modal2} as={Fragment}>
                                <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                    <div className="fixed inset-0 bg-[black]/60 z-[999] overflow-y-auto">
                                        <div className="flex items-center justify-center min-h-screen px-4">
                                            <Transition.Child
                                                as={Fragment}
                                                enter="ease-out duration-300"
                                                enterFrom="opacity-0 scale-95"
                                                enterTo="opacity-100 scale-100"
                                                leave="ease-in duration-200"
                                                leaveFrom="opacity-100 scale-100"
                                                leaveTo="opacity-0 scale-95"
                                            >
                                                <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-screen-2xl my-8 text-black dark:text-white-dark ">
                                                    <div className="w-full">
                                                        <div className="bg-gray-200 h-8 flex items-center px-4 text-sm w-full">
                                                            <span>www.tta.co.kr/미리보기</span>
                                                            <div className="ml-auto text-orange-500 cursor-pointer"><button onClick={() => setModal2(false)}>X</button></div>
                                                        </div>
                                                        <div className="flex items-center bg-gray-400 justify-end w-full max-w-screen-2xl mx-auto p-2">
                                                            <div className="flex items-center space-x-4">
                                                                <button className="text-white text-sm bg-black py-1 px-3 rounded-md">로그인</button>
                                                                <button className="text-black text-sm bg-white py-1 px-3 rounded-md">회원가입</button>
                                                            </div>
                                                        </div>

                                                        <div className="w-full">
                                                            <div className="flex items-center w-full max-w-screen-2xl mx-auto p-2">
                                                                <div className="flex items-center">
                                                                    <img src="/assets/logo.svg" alt="Logo" className="h-8" />
                                                                </div>

                                                                <div className="flex items-center space-x-2 mx-auto">
                                                                    <button className="px-4 py-1 border bg-black text-white text-sm">TTA표준화(가칭)</button>
                                                                    <button className="px-4 py-1 border border-gray-400 text-sm">표준화서비스(가칭)</button>
                                                                    <button className="px-4 py-1 border border-gray-400 text-sm">회원사</button>
                                                                    <button className="px-4 py-1 border border-gray-400 text-sm">발간물</button>
                                                                    <button className="px-4 py-1 border border-gray-400 text-sm">알림마당</button>
                                                                    <button className="px-4 py-1 border border-gray-400 text-sm">마이페이지</button>
                                                                </div>

                                                                <div className="ml-auto">
                                                                    <IconSearch />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="w-full max-w-screen-2xl mx-auto p-4">
                                                            <div className="flex justify-center border-gray-300">
                                                                <button className="px-4 py-2 w-[20rem] text-white bg-blue-800 font-semibold border border-gray-300 border-b-0 rounded-l-md">
                                                                    인사말
                                                                </button>
                                                                <button className="px-4 py-2 w-[20rem] text-gray-700 border-t border-b border-gray-300">
                                                                    연간 표준화 일정
                                                                </button>
                                                                <button className="px-4 py-2 w-[20rem] text-gray-700 border-t border-b border-l border-r rounded-r-md border-gray-300">
                                                                    표준화 현황
                                                                </button>
                                                            </div>

                                                            <div className="flex mt-4">
                                                                <div className="w-1/5 bg-gray-200 h-48 flex items-center justify-center text-gray-500 font-semibold border border-gray-300">
                                                                    이미지 영역
                                                                </div>

                                                                <div className="flex-1 ml-4 border border-gray-300 p-4 h-[40rem]">
                                                                    <h2 className="font-semibold text-gray-700 mb-2">인사말 영역</h2>
                                                                    <p className="text-gray-600 text-sm leading-relaxed">
                                                                        여기에 인사말 내용을 입력합니다. 이 영역은 사용자가 인사말을 입력하여 미리보기를 확인할 수 있는 부분입니다.
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Dialog.Panel>
                                            </Transition.Child>
                                        </div>
                                    </div>
                                </Dialog>
                            </Transition>
                        </div>
                        <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded">
                            수정
                        </button>
                    </div>
                </>
            )}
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
                        <div className="fixed inset-0 bg-[black]/60 z-[999] overflow-y-auto">
                            <div className="flex items-center justify-center min-h-screen px-4">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-screen-lg my-8 text-black dark:text-white-dark px-36">
                                        <div className="flex bg-[#fbfbfb] dark:bg-[#121c2c] items-center justify-center py-12">
                                            <h5 className="font-bold text-lg text-center">이전버전 불러오기</h5>
                                        </div>
                                        <>
                                            <div className="flex flex-col items-center text-center">
                                                <div>
                                                    <img src="/assets/images/Vector.png" alt="Warning Icon" className="w-16 h-14" />
                                                </div>
                                                <div className="mt-4 px-40 py-8 border border-gray-400">
                                                    이전 버전을 불러오시겠습니까? <br />
                                                    ‘예'를 누르면 기존 작성 내용이 삭제됩니다.
                                                </div>
                                            </div>

                                        </>
                                        <div className="flex justify-center items-center my-4 gap-2">
                                            <button type="button" className="border rounded-md px-5 py-1.5" onClick={() => { setModal3(false); }}
                                            >
                                                아니오
                                            </button>
                                            <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white" onClick={() => { setModal3(false) }}>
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
            <h2 className="text-xl font-bold mb-4">이전버전 불러오기</h2>
            <div className="datatables mt-6">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        {
                            accessor: 'turn',
                            title: '순번',
                            sortable: true,
                        },
                        {
                            accessor: 'siteID',
                            title: '사이트ID',
                            sortable: true,
                        },
                        {
                            accessor: 'sitename',
                            title: '사이트명',
                            sortable: true,
                            render: (record) => {
                                const { siteID, sitename } = record as { siteID: string; sitename: string };
                                return (
                                    <span
                                        onClick={() => setSelectedRecord({ siteID, sitename })}
                                        className="cursor-pointer"
                                    >
                                        {sitename}
                                    </span>
                                );
                            },
                        },
                        {
                            accessor: 'details',
                            title: '상세',
                            render: () => (
                                <>
                                    <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                        <button className="font-semibold text-white" onClick={() => { setModal3(true); }}>상세</button>
                                    </div>
                                </>
                            ),
                        },
                    ]}
                    highlightOnHover
                    totalRecords={initialRecords.length}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => setPage(p)}
                    onRecordsPerPageChange={setPageSize}
                    recordsPerPageOptions={[10, 20, 30, 50, 100]}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    minHeight={200}
                    withTableBorder={true}
                />
            </div>
        </div>

    );
};

export default SiteManagerListTable;
