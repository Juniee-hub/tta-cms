'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { Roadmaps, RoadmapsDetails } from '@/types/icts/types';
import { PaginationRequest, RoadmapDetailsCreateDTORequest, RoadmapDetailsUpdateDTORequest, RoadmapRequestCreateDTO, RoadmapRequestUpdateDTO, RoadmapsDetailsRequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

interface RoadmapRequestDTO {
    version?: number;
    masterCategory: number;
    masterId: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string; // "Y" or "N"
    fileDeleteFlag: string;
}

interface RoadmapsDetailsDTO {
    version?: number;
    title: string;
    writer: string;
    department: string;
    publishedDate: string;
    activeFlag: string;
    masterId: number;
    subCodeId: number;
    detailId: number;
}

const RoadmapStrategyMapList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [showDetailView, setShowDetailView] = useState(false);

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [hideCols, setHideCols] = useState<string[]>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<any>(null);
    const [selectedStatus, setSelectedStatus] = useState<string>('받행');
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    //new state
    const {
        postRoadmaps,
        getDetailsRoadmaps,
        getRoadmapImage,
        postUpdateRoadmaps,
        postCreateRoadmaps,
        postDeleteRoadmaps,
        postCreateRoadmapsDetails,
        postUpdateRoadmapsDetails,
        postDeleteRoadmapsDetails,
    } = useApiPortals();
    const [roadmaps, setRoadmaps] = useState<Roadmaps[]>([]);
    const [roadmapsEditId, setRoadmapsEditId] = useState<number>(0);
    const [showDialog, setShowDialog] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [detailRecords, setDetailRecords] = useState<RoadmapsDetails[]>([]);
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    const [isEditDetail, setIsEditDetail] = useState(false);
    const [selectedRowDetail, setSelectedRowDetail] = useState<RoadmapsDetails | null>(null);

    const defaultData = {
        masterId: 0,
        masterCategory: 0,
        publishedDate: '',
        mainCodeId: 0,
        activeFlag: 'N',
        fileDeleteFlag: 'N',
        title: '',
    };

    const [formDataDetails, setFormDataDetails] = useState<RoadmapsDetailsDTO>({
        masterId: 0,
        subCodeId: 0,
        version: 0,
        title: '',
        publishedDate: '',
        writer: '',
        department: '',
        activeFlag: 'N',
        detailId: 0,
    });

    const [formData, setFormData] = useState<RoadmapRequestDTO>(defaultData);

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

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleFormChangeDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormDataDetails((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const handleBack = () => {
        setShowDetailView(false);
    };

    const fetchRoadmaps = async () => {
        try {
            const data = await postRoadmaps({
                masterCategory: 23, // Default category
                searchType: 'title',
                keyword: '',
            });
            setRoadmaps(data.content);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    const useBase64Image = (fileApi: string): string | null => {
        const [base64Image, setBase64Image] = useState<string | null>(null);

        const convertBlobToBase64 = (blob: Blob): Promise<string> => {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        };

        const fetchBase64Image = async (url: string) => {
            try {
                const response = await getRoadmapImage(url); // Call API (url) and return Blob (binary)
                const base64Data = await convertBlobToBase64(response); // Blob to Base64
                setBase64Image(base64Data);
            } catch (error) {
                console.error('Error converting image to Base64:', error);
            }
        };

        useEffect(() => {
            if (fileApi) {
                fetchBase64Image(fileApi); // imageUrl to Base64
            }
        }, [fileApi]);

        return base64Image;
    };

    useEffect(() => {
        fetchRoadmaps();
    }, []);

    const handleDateChange = (date: Date[]) => {
        setSelectedDate(date[0]);
        const selectedDate = new Date(date[0]);
        selectedDate.setHours(17, 0, 0);

        setFormData((prev) => ({
            ...prev,
            publishedDate: selectedDate.toISOString().slice(0, 19).replace('Z', ''),
        }));
    };

    const handleEditClick = (record: Roadmaps) => {
        const data: RoadmapRequestDTO = {
            version: record.version,
            masterCategory: record.masterCategory,
            masterId: record.masterId,
            publishedDate: record.publishedDate,
            mainCodeId: 0, // Set appropriate value
            activeFlag: 'N',
            fileDeleteFlag: 'N',
        };
        setRoadmapsEditId(record.masterCategory);
        setSelectedDate(new Date(record.publishedDate));
        setFormData(data);
        setIsEdit(true);
        setShowDialog(true);
    };

    const handleEditRoadmaps = async () => {
        const reqDTO: RoadmapRequestUpdateDTO = { ...formData, masterId: roadmapsEditId };

        try {
            const response = await postUpdateRoadmaps(file, reqDTO);
            console.log('Banner created without user details:', response);
            setIsEdit(false);
            setFormData(defaultData);
            setFile(null);
            fetchRoadmaps();
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleRegisterClick = () => {
        const highestVersion = Math.max(...roadmaps.map((r) => r.version));
        const newVersion = highestVersion + 1;

        setFormData({
            ...defaultData,
            version: newVersion,
            masterCategory: 23, // Get last 2 digits
        });
        setFile(null);
        setIsEdit(false);
        setShowDialog(true);
    };

    const handleCreate = async () => {
        const reqDTO: RoadmapRequestCreateDTO = formData;

        try {
            const response = await postCreateRoadmaps(file, reqDTO);
            console.log('Banner created without user details:', response);
            setShowDialog(false);
            setFormData(defaultData);
            setFile(null);
            fetchRoadmaps();
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleDeleteRoadmaps = async (id: number) => {
        try {
            const response = await postDeleteRoadmaps({ masterId: id });
            await fetchRoadmaps();
            setShowDialog(false);
            return response;
        } catch (error) {
            console.error('Error deleting roadmap:', error);
        }
    };

    const fetchDetailRoadmaps = async (row: Roadmaps) => {
        try {
            const searchData: RoadmapsDetailsRequest = {
                masterId: row.masterId,
                searchType: 'title',
                keyword: '',
            };

            const response = await getDetailsRoadmaps(searchData);
            setDetailRecords(response.content);
            setShowDetailView(true);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const handleEditClickDetail = (record: RoadmapsDetailsDTO) => {
        const data = {
            ...record,
        };
        setFormDataDetails(data);
        setSelectedDate(new Date(record.publishedDate));
        setIsEditDetail(true);
        setShowDialogDetail(true);
    };

    const handleRegisterClickDetail = () => {
        setSelectedRowDetail(null);
        setSelectedDate(undefined);
        setIsEditDetail(false);
        setShowDialogDetail(true);
    };

    const handleCreateDetail = async (row: Roadmaps) => {
        const reqDTO: RoadmapDetailsCreateDTORequest = formDataDetails;
        try {
            const response = await postCreateRoadmapsDetails(file, reqDTO);
            setShowDialogDetail(false);
            fetchDetailRoadmaps(row);
        } catch (error) {
            console.error('Error creating detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleEditRoadmapsDetail = async (row) => {
        const reqDTO: RoadmapDetailsUpdateDTORequest = formDataDetails;
        try {
            const response = await postUpdateRoadmapsDetails(file, reqDTO);
            setShowDialogDetail(false);
            fetchDetailRoadmaps(row);
        } catch (error) {
            console.error('Error updating detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleDeleteRoadmapsDetail = async (id: number) => {
        try {
            await postDeleteRoadmapsDetails({ detailId: id });
            setShowDialogDetail(false);
        } catch (error) {
            console.error('Error deleting detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleDownloadClick = (url: string) => {
        console.log(url);
        const link = document.createElement('a');
        link.href = url;
        link.download = `example.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            {!showDetailView ? (
                <div className="panel mt-6">
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex items-center ">
                            <button type="button" className=" btn btn-primary text-nowrap" onClick={handleRegisterClick}>
                                <span>등록</span>
                            </button>
                        </div>
                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            {/* Dropdown */}
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                ></Dropdown>
                            </div>

                            <div className="w-full">
                                <div className="flex">
                                    <input
                                        type="text"
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                        placeholder="검색어 입력"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />

                                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={roadmaps}
                            columns={[
                                {
                                    accessor: 'fileApi',
                                    width: 120,
                                    title: '이미지',
                                    textAlign: 'center',
                                    render: ({ fileApi, title }: Roadmaps) => {
                                        const base64Image = useBase64Image(fileApi); // custom hook?

                                        return (
                                            <div className="relative mx-auto h-32 w-24">
                                                {base64Image ? (
                                                    <Image src={base64Image} alt={title} fill className="object-cover transition-transform duration-300 hover:scale-105" sizes="90px" priority />
                                                ) : (
                                                    <p>Loading...</p> // 로딩 중 표시
                                                )}
                                            </div>
                                        );
                                    },
                                },
                                {
                                    accessor: 'version',
                                    title: 'Ver.',
                                    width: 120,
                                    textAlign: 'center',
                                    render: ({ version }) => `Ver. ${version}`,
                                },
                                {
                                    accessor: 'title',
                                    title: '제목',
                                    render: (row) => (
                                        <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => fetchDetailRoadmaps(row)}>
                                            {row.title}
                                        </div>
                                    ),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'publishedDate',
                                    title: '발행일',
                                    render: ({ publishedDate }) =>
                                        new Date(publishedDate).toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        }),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    render: (record: Roadmaps) => (
                                        <button type="button" className="btn btn-success mx-auto" onClick={() => handleEditClick(record)}>
                                            수정
                                        </button>
                                    ),
                                    textAlign: 'center',
                                },
                            ]}
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={setPage}
                            minHeight={200}
                            paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                        />
                    </div>
                    <Transition appear show={showDialog} as={Fragment}>
                        <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)} className="relative z-50">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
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
                                        <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setShowDialog(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                {isEdit ? '로드맵/전략맵 상위 수정' : '활용맵 상위 등록'}
                                            </div>
                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0" htmlFor="version">
                                                            Ver.
                                                        </label>
                                                        <input id="version" type="text" className="form-input" value={formData.version} disabled />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0">
                                                            발행일
                                                        </label>
                                                        <Flatpickr
                                                            value={isEdit ? formData.publishedDate : ''}
                                                            options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                            className="form-input"
                                                            onChange={handleDateChange}
                                                            placeholder="2024-10-20"
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0">
                                                            대표이미지
                                                        </label>
                                                        <div className="flex grow flex-col">
                                                            <div className="mb-2 flex">
                                                                <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                    파일선택
                                                                </button>
                                                                <input ref={fileInputRef} id="fileInput" type="file" accept=".png, .jpeg" onChange={handleFileChange} className="hidden" />
                                                                <input
                                                                    type="text"
                                                                    id="attachment"
                                                                    placeholder="No file selected"
                                                                    value={file ? file.name : ''}
                                                                    readOnly
                                                                    className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                />
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            </div>
                                                            {isEdit && (
                                                                <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">
                                                                    * 첨부파일을 다시 올릴 경우, 신규 파일로 대체됩니다
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0">
                                                            정책
                                                        </label>
                                                        <select className="form-select">
                                                            <option value="">정책 선택</option>
                                                            <option value="선택 1">선택 1</option>
                                                            <option value="선택 2 ">선택 2 </option>
                                                        </select>
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0">
                                                            발행여부
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    defaultValue={isEdit ? formData.activeFlag : 'N'}
                                                                    value="받행"
                                                                    checked={formData.activeFlag === 'Y'}
                                                                    onChange={() => handleRadioChange('Y')}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">받행</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value="미받행"
                                                                    checked={formData.activeFlag === 'N'}
                                                                    onChange={() => handleRadioChange('N')}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">미받행</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex items-center ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={isEdit ? handleEditRoadmaps : handleCreate}>
                                                            {isEdit ? '수정' : '등록'}
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                            {isEdit ? '목록' : '취소'}
                                                        </button>
                                                        {isEdit && (
                                                            <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => handleDeleteRoadmaps(formData.masterId)}>
                                                                삭제
                                                            </button>
                                                        )}
                                                    </div>
                                                </form>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            ) : (
                <div className="panel mt-6">
                    <div className="mb-5 flex items-center">
                        <button type="button" className=" btn btn-outline-dark text-nowrap" onClick={() => handleBack()}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                                <path
                                    fillRule="evenodd"
                                    d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5"
                                />
                            </svg>
                            <span>이전으로</span>
                        </button>
                    </div>
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            {/* Dropdown */}
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px]"></ul>
                                </Dropdown>
                            </div>

                            <div className="w-full">
                                <div className="flex">
                                    <input
                                        type="text"
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                        placeholder="검색어 입력"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />

                                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <DataTable
                        records={detailRecords}
                        columns={[
                            {
                                accessor: 'detailId',
                                title: 'NO',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'version',
                                title: 'Ver.',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                render: (row: RoadmapsDetails) => (
                                    <div
                                        className="cursor-pointer text-primary hover:text-blue-600"
                                        onClick={() => {
                                            handleEditClickDetail(row);
                                        }}
                                    >
                                        {row.title}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'publishedDate',
                                title: '발행일',
                                textAlign: 'center',
                                render: ({ publishedDate }) =>
                                    new Date(publishedDate).toLocaleDateString('ko-KR', {
                                        year: 'numeric',
                                        month: '2-digit',
                                    }),
                            },
                            {
                                accessor: 'writer',
                                title: '저자',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'downloadCount',
                                title: '다운수',
                                textAlign: 'center',
                                render: ({ downloadCount }) => (downloadCount || 0).toLocaleString(),
                            },
                            {
                                accessor: 'fileViewerApi',
                                title: 'PDF보기',
                                render: ({ fileViewerApi }) => (
                                    <div className="flex justify-center">
                                        {fileViewerApi && (
                                            <button onClick={() => setIsOpenPDF(true)}>
                                                <IconPdf />
                                            </button>
                                        )}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'fileDownloadApi',
                                title: '파일',
                                render: ({ fileDownloadApi }) => (
                                    <div className="flex cursor-pointer justify-center" onClick={() => handleDownloadClick(fileDownloadApi)}>
                                        {fileDownloadApi && <IconPdf />}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                        ]}
                    />
                    <div className="absolute bottom-7 right-5 items-center justify-end">
                        <button
                            type="button"
                            className=" btn btn-primary text-nowrap"
                            onClick={() => {
                                handleRegisterClickDetail();
                            }}
                        >
                            <span>등록</span>
                        </button>
                    </div>
                    <Transition appear show={isOpenPDF} as={Fragment}>
                        <Dialog as="div" className="relative z-50" onClose={() => setIsOpenPDF(false)}>
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0 bg-black/60" />
                            </Transition.Child>

                            <div className="fixed inset-0 overflow-y-auto">
                                <div className="flex min-h-full items-center justify-center p-4">
                                    <Transition.Child
                                        as={Fragment}
                                        enter="ease-out duration-300"
                                        enterFrom="opacity-0 scale-95"
                                        enterTo="opacity-100 scale-100"
                                        leave="ease-in duration-200"
                                        leaveFrom="opacity-100 scale-100"
                                        leaveTo="opacity-0 scale-95"
                                    >
                                        <Dialog.Panel className="panel w-full max-w-5xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                <div className="text-lg font-bold">PDF Viewer</div>
                                                <button onClick={() => setIsOpenPDF(false)} className="text-gray-400 hover:text-gray-800 dark:hover:text-gray-600">
                                                    <IconX className="h-5 w-5" />
                                                </button>
                                            </div>

                                            <div className="p-5">
                                                <div className="h-[80vh] w-full">
                                                    <iframe src="/file_example_1.pdf" className="h-full w-full" title="PDF Document" />
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>

                    <Transition appear show={showDialogDetail} as={Fragment}>
                        <Dialog as="div" open={showDialogDetail} onClose={() => setShowDialogDetail(false)} className="relative z-50">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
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
                                        <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setShowDialogDetail(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                {isEditDetail ? '로드맵/전략맵 하위 컨텐츠 상세' : '로드맵/전략맵 하위 컨텐츠 등록'}
                                            </div>
                                            <div className="p-5 sm:p-8">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                            Ver.
                                                        </label>
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="2024 자동완성"
                                                            value={isEditDetail ? formDataDetails.version : formDataDetails.version}
                                                            disabled
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                            발행일
                                                        </label>
                                                        <Flatpickr
                                                            value={selectedDate}
                                                            options={{ dateFormat: 'Y-m', position: isRtl ? 'auto right' : 'auto left' }}
                                                            className="form-input"
                                                            onChange={(date) => setSelectedDate(date[0])}
                                                            placeholder="2023.10 자동완성"
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                            제목
                                                        </label>
                                                        <input
                                                            id="title"
                                                            type="text"
                                                            placeholder="제목을 입력하세요"
                                                            className="form-input"
                                                            value={formDataDetails.title}
                                                            onChange={handleFormChangeDetails}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                            카테고리
                                                        </label>
                                                        <select className="form-select">
                                                            <option value="">전략보고서</option>
                                                            <option value="선택 1">선택 1</option>
                                                            <option value="선택 2 ">선택 2 </option>
                                                        </select>
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="department">
                                                            저자
                                                        </label>
                                                        <input
                                                            id="writer"
                                                            type="text"
                                                            placeholder="제목을 입력하세요"
                                                            className="form-input"
                                                            value={formDataDetails.writer}
                                                            onChange={handleFormChangeDetails}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                            소속
                                                        </label>
                                                        <input id="version" type="text" placeholder="표준기획단" className="form-input" value={''} />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                                                            대표이미지
                                                        </label>
                                                        <div className="flex grow flex-col">
                                                            <div className="mb-2 flex">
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
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            </div>

                                                            <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">
                                                                * 첨부파일 용량제한 : 700Mb 이하 &nbsp; &nbsp; * 첨부파일을 다시 올릴 경우, 신규 파일로 대체됩니다
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex flex-col items-center sm:flex-row ${isEditDetail ? 'justify-center' : 'justify-end'}`}>
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                            onClick={() => {
                                                                if (isEditDetail) {
                                                                    handleEditRoadmapsDetail(formDataDetails.detailId);
                                                                } else {
                                                                    handleCreateDetail(formDataDetails.masterId);
                                                                }
                                                            }}
                                                        >
                                                            {isEditDetail ? '수정' : '등록'}
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialogDetail(false)}>
                                                            {isEditDetail ? '목록' : '취소'}
                                                        </button>
                                                        {isEditDetail && (
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                                onClick={() => handleDeleteRoadmapsDetail(formDataDetails.detailId)}
                                                            >
                                                                삭제
                                                            </button>
                                                        )}
                                                    </div>
                                                </form>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            )}
        </>
    );
};

export default RoadmapStrategyMapList;
