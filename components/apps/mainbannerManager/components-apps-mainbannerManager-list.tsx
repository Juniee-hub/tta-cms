'use client';
import IconPlus from '@/components/icon/icon-plus';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import 'tippy.js/dist/tippy.css';
import Image from 'next/image';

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

interface BannerData {
    bannerId: string;
    order: string;
    bannerName: string;
    link: string;
    text: string;
    date: string;
    imageUrl: string;
    bannerGroup?: string;
    text1?: string;
    text2?: string;
    text3?: string;
    image?: string;
    status?: string;
}

const MainBannerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [modal3, setModal3] = useState(false);
    const [editmode, setEditmode] = useState(false);
    const [modaldel, setModalDel] = useState(false);
    const [file, setFile] = useState<any>(null);
    const [additionalTextFields, setAdditionalTextFields] = useState<{ id: number; value: string }[]>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);

    const addTextField = () => {
        setAdditionalTextFields([...additionalTextFields, { id: Date.now(), value: '' }]);
    };

    // Hàm xử lý thay đổi giá trị của additional text fields
    const handleAdditionalTextChange = (id: number, value: string) => {
        setAdditionalTextFields(additionalTextFields.map((field) => (field.id === id ? { ...field, value } : field)));
    };

    // Hàm xóa additional text field
    const removeTextField = (id: number) => {
        setAdditionalTextFields(additionalTextFields.filter((field) => field.id !== id));
    };

    const [formData, setFormData] = useState({
        bannerId: 0,
        bannerGroup: '',
        bannerName: '',
        link: '',
        order: '',
        text1: '',
        text2: '',
        text3: '',
        image: '',
        status: 'O',
    });

    const handleRegisterClick = () => {
        setFormData({
            bannerId: 0,
            bannerGroup: '',
            bannerName: '',
            link: '',
            order: '',
            text1: '',
            text2: '',
            text3: '',
            image: '',
            status: 'O',
        });
        setModal3(true);
        setEditmode(false);
    };

    const handleEditClick = (record: BannerData) => {
        setFormData({
            bannerId: Number(record.bannerId),
            bannerGroup: record.bannerGroup || '',
            bannerName: record.bannerName,
            link: record.link,
            order: record.order,
            text1: record.text1 || 'TTA통합표준포털서비스',
            text2: record.text2 || 'ICT 표준화의 기준',
            text3: record.text3 || 'ICT기술 표준화를 선도하는 TTA의 통합 표준포털 서비스 입니다.',
            image: record.image || '',
            status: record.status || 'O',
        });
        setModal3(true);
        setEditmode(true);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    // Hàm xóa giá trị input
    const handleClearInput = (fieldName: string) => {
        setFormData((prev) => ({
            ...prev,
            [fieldName]: '',
        }));
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
    };

    const handleChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex items-center justify-end">
                    <button className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white" onClick={handleRegisterClick}>
                        <IconPlus />
                        <span>등록</span>
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<BannerData>
                        className="table-hover whitespace-nowrap"
                        records={rowData}
                        columns={[
                            {
                                accessor: 'bannerId',
                                title: '배너ID',
                                width: 80,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'order',
                                title: '순번',
                                width: 60,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'bannerName',
                                title: '배너명',
                                width: 150,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'link',
                                title: '링크',
                                width: 180,
                                textAlign: 'center',
                                render: (record) => (
                                    <a href={record.link as string} target="_blank" rel="noopener noreferrer">
                                        {record.link as string}
                                    </a>
                                ),
                            },
                            {
                                accessor: 'text',
                                title: '텍스트',
                                width: 350,
                                render: ({ text }: BannerData) => (
                                    <div className="whitespace-normal break-words" title={text}>
                                        {text}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'date',
                                title: '등록일',
                                width: 120,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'imageUrl',
                                width: 400,
                                title: '이미지',
                                textAlign: 'center',
                                render: ({ imageUrl, bannerName }: BannerData) => (
                                    <div className="relative mx-auto h-32 w-52">
                                        <Image src={imageUrl} alt={bannerName} fill className="object-cover" />
                                    </div>
                                ),
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 120,
                                textAlign: 'center',
                                render: (record: BannerData) => (
                                    <button onClick={() => handleEditClick(record)} type="button" className="btn btn-success">
                                        수정
                                    </button>
                                ),
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                textAlign: 'center',
                                render: () => (
                                    <div className="flex h-7 w-12 items-center justify-center text-nowrap rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                        <button type="button" className="btn btn-danger" onClick={() => setModalDel(true)}>
                                            삭제
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        minHeight={200}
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
                                            <button
                                                type="button"
                                                onClick={() => setModal3(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>

                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="bannerGroup" className="w-24 shrink-0">
                                                            배너그룹
                                                        </label>
                                                        <select id="ctnSelect1" className="form-select text-white-dark" required>
                                                            <option>배너그룹 선택</option>
                                                            <option>하나</option>
                                                            <option>둘</option>
                                                            <option>삼</option>
                                                        </select>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="bannerName" className="w-24 shrink-0">
                                                            배너명
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input
                                                                id="bannerName"
                                                                type="text"
                                                                placeholder="메인배너 테스트 01"
                                                                className="form-input pr-10"
                                                                value={formData.bannerName}
                                                                onChange={handleInputChange}
                                                            />
                                                            {formData.bannerName && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => handleClearInput('bannerName')}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="link" className="w-24 shrink-0">
                                                            링크
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input id="link" type="text" placeholder="링크 주소 입력" className="form-input pr-10" value={formData.link} onChange={handleInputChange} />
                                                            {formData.link && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => handleClearInput('link')}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="order" className="w-24 shrink-0">
                                                            순서
                                                        </label>
                                                        <div className="relative w-36">
                                                            <input id="order" type="text" placeholder="0" className="form-input pr-10" value={formData.order} onChange={handleInputChange} />
                                                            {formData.order && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => handleClearInput('order')}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                        <span>*숫자가 높을수록 먼저 출력됩니다.</span>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="text1" className="w-24 shrink-0">
                                                            텍스트1
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input id="text1" type="text" placeholder="텍스트1 입력" className="form-input pr-10" value={formData.text1} onChange={handleInputChange} />
                                                            {formData.text1 && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => handleClearInput('text1')}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="text2" className="w-24 shrink-0">
                                                            텍스트2
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input id="text2" type="text" placeholder="텍스트2 입력" className="form-input pr-10" value={formData.text2} onChange={handleInputChange} />
                                                            {formData.text2 && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => handleClearInput('text2')}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="text3" className="w-24 shrink-0">
                                                            텍스트3
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input id="text3" type="text" placeholder="텍스트3 입력" className="form-input pr-10" value={formData.text3} onChange={handleInputChange} />
                                                            {formData.text3 && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => handleClearInput('text3')}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="mb-4 cursor-pointer items-center justify-between gap-5 rounded-md bg-gray-300 p-2 hover:bg-gray-400 sm:flex md:gap-10"
                                                        onClick={addTextField}
                                                    >
                                                        <h1 className="flex w-full items-center justify-center text-center">텍스트 추가 +</h1>
                                                    </div>
                                                    {additionalTextFields.map((field) => (
                                                        <div key={field.id} className="mb-4 flex items-start gap-5 sm:flex md:gap-2">
                                                            <label className="w-24 shrink-0">추가 텍스트</label>
                                                            <div className="relative flex-1">
                                                                <textarea
                                                                    rows={3}
                                                                    placeholder="추가 텍스트 입력"
                                                                    className="form-input pr-10"
                                                                    value={field.value}
                                                                    onChange={(e) => handleAdditionalTextChange(field.id, e.target.value)}
                                                                />
                                                            </div>
                                                            <button type="button" className="rounded border bg-red-500 px-1.5 text-white hover:bg-red-600" onClick={() => removeTextField(field.id)}>
                                                                삭제
                                                            </button>
                                                        </div>
                                                    ))}

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0">
                                                            첨부파일
                                                        </label>
                                                        <div className="flex grow">
                                                            <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                파일선택
                                                            </button>
                                                            <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                            <input
                                                                type="text"
                                                                id="attachment"
                                                                placeholder="No file selected"
                                                                value={file ? file.name : ''}
                                                                readOnly
                                                                className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                            />
                                                            {file && (
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-28 shrink-0">
                                                            표출여부
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio" className="form-radio" name="status" value="O" checked={formData.status === 'O'} onChange={handleChange} />
                                                                <span className="ltr:pl-2 rtl:pr-2">노출</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio" className="form-radio" name="status" value="X" checked={formData.status === 'X'} onChange={handleChange} />
                                                                <span className="ltr:pl-2 rtl:pr-2">일시정지</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex items-center justify-end`}>
                                                        <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                            목록
                                                        </button>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal3(false)}>
                                                            {editmode ? '수정' : '등록'}
                                                        </button>
                                                    </div>
                                                </form>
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
