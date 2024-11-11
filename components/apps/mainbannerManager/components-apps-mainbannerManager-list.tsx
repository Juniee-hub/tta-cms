'use client';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import 'tippy.js/dist/tippy.css';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

const rowData = [
    {
        bannerId: '1',
        order: '01',
        bannerName: '메인배너 테스트 1',
        link: 'http://TTA.co.kr',
        text: 'TTA통합표준정보서비스 ICT 표준화의 기본 ICT기술 표준화를 선도하는 TTA의 통합 표준정보 서비스 입니다.',
        date: '2024-10-17',
        imageUrl: '/assets/images/bn1.png',
    },
    {
        bannerId: '2',
        order: '02',
        bannerName: '메인배너 테스트 2',
        link: 'http://TTA.example.co.kr',
        text: 'TTA통합표준정보서비스 ICT 표준화의 기본 ICT기술 표준화를 선도하는 TTA의 통합 표준정보 서비스 입니다.',
        date: '2024-10-17',
        imageUrl: '/assets/images/bn2.png',
    },
];

type RowData = {
    bannerGroup: string;
    bannerName: string;
    link: string;
    order: string;
    text1: string;
    text2: string;
    text3: string;
    image: string;
    status: string;
};

const MainBannerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);

    const handleRowClick = () => {
        setShowDetailTable(!showDetailTable);
    };

    const handleRowEditClick = (record) => {
        setSelectedRow(record);
        setFormData({
            bannerGroup: '',
            bannerName: record.bannerName,
            link: record.link,
            order: record.order,
            text1: record.text,
            text2: '',
            text3: '',
            image: record.imageUrl,
            status: 'active',
        });
        setShowDetailTable(true);
    };

    const [formData, setFormData] = useState({
        bannerGroup: '',
        bannerName: '',
        link: '',
        order: '',
        text1: '',
        text2: '',
        text3: '',
        image: '',
        status: 'active',
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                bannerGroup: '',
                bannerName: selectedRow.bannerName,
                link: selectedRow.link,
                order: selectedRow.order,
                text1: selectedRow.text1,
                text2: selectedRow.text2,
                text3: selectedRow.text3,
                image: selectedRow.image,
                status: 'active',
            });
        }
    }, [selectedRow]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex items-center justify-end">
                    <button className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white" onClick={handleRowClick}>
                        <IconPlus />
                        <span>등록</span>
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={rowData}
                        columns={[
                            {
                                accessor: 'bannerId',
                                title: '배너ID',
                            },
                            {
                                accessor: 'order',
                                title: '순번',
                            },
                            {
                                accessor: 'bannerName',
                                title: '배너명',
                            },
                            {
                                accessor: 'link',
                                title: '링크',
                                render: (record) => (
                                    <a href={record.link} target="_blank" rel="noopener noreferrer">
                                        {record.link}
                                    </a>
                                ),
                            },
                            {
                                accessor: 'text',
                                title: '텍스트',
                            },
                            {
                                accessor: 'date',
                                title: '등록일',
                            },
                            {
                                accessor: 'imageUrl',
                                title: '이미지',
                                render: (record) => <img src={record.imageUrl} alt={record.bannerName} className="mx-auto h-16 w-32 object-cover" />,
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                render: (record) => (
                                    <div
                                        className="flex h-7 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600"
                                        onClick={() => setModal3(true)}
                                    >
                                        <button type="button" className="btn btn-success">
                                            수정
                                        </button>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                render: () => (
                                    <div className="flex h-7 w-12 items-center justify-center rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                        <button type="button" className="btn btn-danger" onClick={() => setModalDel(true)}>
                                            삭제
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        minHeight={200}
                        withColumnBorders
                    />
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="mb-8 grid grid-cols-1 gap-2 bg-gray-200 p-2 sm:grid-cols-5 sm:gap-px sm:p-0">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">배너그룹</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <select
                                                            name="bannerGroup"
                                                            value={formData.bannerGroup}
                                                            onChange={handleInputChange}
                                                            className="w-full rounded border border-gray-300 p-2 focus:outline-none sm:w-[20rem]"
                                                        >
                                                            <option value="">배너그룹 선택</option>
                                                            <option value="group1">Group 1</option>
                                                            <option value="group2">Group 2</option>
                                                        </select>
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">배너명</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.bannerName}
                                                            readOnly
                                                            placeholder="배너명 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">링크</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.link}
                                                            placeholder="링크 주소 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">순서</div>
                                                    <div className="col-span-4 flex flex-col border-b border-r border-t bg-white p-2 sm:flex-row">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.order}
                                                            placeholder="0"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none sm:w-[20rem]"
                                                        />
                                                        <span className="mt-2 text-sm sm:ml-2 sm:mt-0">*숫자가 높을수록 먼저 출력됩니다.</span>
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">텍스트1</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.text1}
                                                            placeholder="텍스트 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">텍스트2</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.text2}
                                                            placeholder="텍스트 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">텍스트3</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.text3}
                                                            placeholder="텍스트 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="col-span-1 flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold sm:col-span-5">텍스트 추가 +</div>

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                    <div className="col-span-4 flex flex-col items-start gap-2 border-b border-r bg-white p-2 sm:flex-row sm:items-center">
                                                        <label className="flex items-center">
                                                            <input type="radio" name="status" value="active" checked={formData.status === 'active'} onChange={handleInputChange} className="mr-2" />
                                                            표출함
                                                        </label>
                                                        <label className="flex items-center">
                                                            <input type="radio" name="status" value="inactive" checked={formData.status === 'inactive'} onChange={handleInputChange} className="mr-2" />
                                                            표출안함
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal3(false)}>
                                                        등록
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                    <Transition appear show={modaldel} as={Fragment}>
                        <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setModalDel(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Confirm Delete</div>
                                            <div className="p-5">
                                                <p>Do you want delete item?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                        Cancel
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => setModalDel(false)}>
                                                        OK
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            </>
        </div>
    );
};

export default MainBannerListTable;
