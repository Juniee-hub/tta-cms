'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { Roadmaps, Roadmap, RoadmapsDetails } from '@/types/icts/types';
import { PaginationRequest, RoadmapDetailsCreateDTORequest, RoadmapDetailsUpdateDTORequest, RoadmapRequestCreateDTO, RoadmapRequestUpdateDTO, RoadmapsDetailRequest, RoadmapsDetailsRequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";

interface RoadmapRequestDTO {
    // version?: number;
    masterCategory: number;
    // masterId: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string; // "Y" or "N"
    // fileDeleteFlag: string;
}

interface UpdateRoadmapRequestDTO {
    masterId : number;
    publishedDate : string;
    mainCodeId : number;
    activeFlag : string;
    fileDeleteFlag : string;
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
    const [pageDetail, setPageDetail] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [pageSizeDetail, setPageSizeDetail] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [hideCols, setHideCols] = useState<string[]>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');
    const [searchDetail, setSearchDetail] = useState('');

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<any>(null);
    const [selectedStatus, setSelectedStatus] = useState<string>('발행');
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    //new state
    const {
        postRoadmaps,
        postRoadmap,
        getDetailsRoadmaps,
        getDetailRoadmap,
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
    const [totalpage, setTotalpage] = useState<number>(0);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [checkmodalDetail, setModalDetailCheck] = useState(false);
    const [deletemodeDetail, setDeleteModeDetail] = useState(false);
    const [createmodeDetail, setCreateModeDetail] = useState(false);
    const [masterid, setMasterId] = useState(0);

    const cols = [
        { accessor: 'title', title: '제목' },
        // { accessor: 'displayOrder', title: '표출기간' },
        // { accessor: 'activeFlag', title: '활성화 여부' },
        // { accessor: 'startDate', title: '등록일' },
        // { accessor: 'endDate', title: '마지막 수정일' },
        // { accessor: 'edit', title: '수정' },
    ];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [searchtypeDetail, setSearchTypeDetail] = useState<any>(cols[0].accessor);

    const defaultData = {
        // masterId: 0,
        masterCategory: 0,
        publishedDate: new Date().toISOString(),
        mainCodeId: 0,
        activeFlag: 'N',
        // fileDeleteFlag: 'N',
        // title: '',
    };

    const defaultRoadmapData: UpdateRoadmapRequestDTO = {
        masterId: 0,
        publishedDate: '',
        mainCodeId: 0,
        activeFlag: 'N',
        fileDeleteFlag: 'N'
    };

    const [formDataDetails, setFormDataDetails] = useState<RoadmapsDetailsDTO>({
        masterId: 0,
        subCodeId: 0,
        version: 0,
        title: '',
        publishedDate: new Date().toISOString(),
        writer: '',
        department: '',
        activeFlag: 'N',
        detailId: 0,
    });

    const [formData, setFormData] = useState<RoadmapRequestDTO>(defaultData);
    const [updateformData, setUpdateFormData] = useState<UpdateRoadmapRequestDTO>(defaultRoadmapData);
    const [formRoadmapData, setFormRoadmapData] = useState<Roadmap>({} as Roadmap);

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
        if (isEdit) {
            setUpdateFormData((prev) => ({
                ...prev,
                fileDeleteFlag: 'Y',
            }));
        }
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

    const fetchRoadmaps = async (page: number, searchType = searchtype, keyword = search) => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);
        
        setRoadmaps([]);
        if (keyword=== null) {
            setSearchType(null);
        }

        const requestData = {
            masterCategory: 23, // Default category
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const data = await postRoadmaps(requestData, page - 1, pageSize);
            setRoadmaps(data.content);
            setTotalRecords(data.totalElements);
            setTotalpage(data.totalPages);
            setFormRoadmapData({} as Roadmap);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    const HandleRoadmap = async (masterId: number) => {

        const requestData = {
            masterId: masterId
        };

        try {
            const data = await postRoadmap(requestData);
            setFormRoadmapData(data);
            setUpdateFormData({
                masterId: data.masterId,
                publishedDate: data.publishedDate,
                mainCodeId: data.mainCodeId,
                activeFlag: data.activeFlag,
                fileDeleteFlag: ''
            });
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
        if (showDetailView) {
            fetchDetailRoadmaps(pageDetail);
        }
    }, [pageDetail]);


    useEffect(() => {
        fetchRoadmaps(page);
    }, [page]);

    const handleDateChange = (date: Date[]) => {
        setSelectedDate(date[0]);
        const selectedDate = new Date(date[0]);
        selectedDate.setHours(17, 0, 0);

        setFormData((prev) => ({
            ...prev,
            publishedDate: selectedDate.toISOString().slice(0, 19).replace('Z', ''),
        }));
        
        if (isEdit) {
            setUpdateFormData((prev) => ({
                ...prev,
                publishedDate: selectedDate.toISOString().slice(0, 19).replace('Z', ''),
            }));
        }
    };

    const handleEditClick = () => {
        setRoadmapsEditId(formRoadmapData.masterId);
        setSelectedDate(new Date(formRoadmapData.publishedDate));
        setIsEdit(true);
        setShowDialog(true);
    };

    const handleEditRoadmaps = async () => {
        const reqDTO: UpdateRoadmapRequestDTO = updateformData;

        try {
            const response = await postUpdateRoadmaps(file, reqDTO);
            console.log('Banner updated without user details:', response);
            setIsEdit(false);
            setFormData(defaultData);
            setUpdateFormData(defaultRoadmapData);
            setFormRoadmapData({} as Roadmap);
            setFile(null);
            fetchRoadmaps(page);
            setShowDialog(false);
        } catch (error) {
            console.error('Error updating banner:', error);
            setShowDialog(false);
        }
    };

    const handleRegisterClick = () => {
        setFormData({
            ...defaultData,
            masterCategory: 23, // Get last 2 digits
        });
        setFile(null);
        setIsEdit(false);
        setCreateMode(true);
        setDeleteMode(false);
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
            await fetchRoadmaps(page); // 등록 후 데이터 새로고침
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleDeleteRoadmaps = async (id: number) => {
        try {
            const response = await postDeleteRoadmaps({ masterId: id });
            setShowDialog(false);
            await fetchRoadmaps(page); // 삭제 후 데이터 새로고침
            return response;
        } catch (error) {
            console.error('Error deleting roadmap:', error);
        }
    };

    const fetchDetailRoadmaps = async (page: number, searchType = searchtypeDetail, keyword = searchDetail, row: Roadmaps | null = null) => {
        setModalDetailCheck(false);
        setDeleteModeDetail(false);
        setCreateModeDetail(false);

        setDetailRecords([]);
        if (keyword=== null) {
            setSearchType(null);
        }

        const requestData: RoadmapsDetailsRequest = {
            masterId: row ? row.masterId : masterid,
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await getDetailsRoadmaps(requestData, page - 1, pageSize);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
                }));

            setDetailRecords(sortedResponse);
            setTotalRecords(response.totalElements);
            setTotalpage(response.totalPages);
            setShowDetailView(true);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const handleEditClickDetail = async (record: RoadmapsDetails) => {

        const requestData: RoadmapsDetailRequest = {
            detailId: record.detailId,
        };

        try {
            const response = await getDetailRoadmap(requestData);
            setFormDataDetails(prev => ({
                ...prev,
                ...Object.fromEntries(
                    Object.entries(record).filter(([key]) => record[key] != null)
                )
            }));
            setFormDataDetails(prev => ({
                ...prev,
                ...Object.fromEntries(
                    Object.entries(response).filter(([key]) => response[key] != null)
                )
            }));
            setSelectedDate(new Date(record.publishedDate));
            setIsEditDetail(true);
            setShowDialogDetail(true);
            
        } catch (error) {
            console.error('Error fetching details:', error);
        }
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
            fetchDetailRoadmaps(pageDetail);
        } catch (error) {
            console.error('Error creating detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleEditRoadmapsDetail = async () => {
        const reqDTO = {
            detailId: formDataDetails.detailId,
            title: formDataDetails.title,
            writer: formDataDetails.writer,
            department: formDataDetails.department,
            subCodeId: formDataDetails.subCodeId
        };
        
        try {
            const response = await postUpdateRoadmapsDetails(file, reqDTO);
            setShowDialogDetail(false); 
            fetchDetailRoadmaps(page);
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

    const handleRowClick = (row: Roadmaps) => {
        window.location.href = `/apps/roadmap-strategymap/${row.masterId}`;
    };


    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex items-center justify-between">
                    <button onClick={handleRegisterClick} className="flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white">
                        <span>등록</span>
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <select
                                className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-[80px] h-10 px-2 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark text-left pl-5"
                                value={pageSize}
                                onChange={(e) => {
                                    setPageSize(Number(e.target.value));
                                    setPage(1);
                                    fetchRoadmaps(1, searchtype, search);
                                }}
                            >
                                {[10, 20, 30, 40, 50, 100].map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}
                            </select>

                            <select
                                className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-[120px] h-10 px-2 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                value={searchtype}
                                onChange={(e) => setSearchType(e.target.value)}
                            >
                                {cols.map((col, i) => (
                                    <option key={i} value={col.accessor}>
                                        {col.title}
                                    </option>
                                ))}
                            </select>

                            <div className="flex">
                                <input 
                                    type="text" 
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                    placeholder="검색어 입력" 
                                    value={search} 
                                    onChange={(e) => setSearch(e.target.value)} 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setPage(1);
                                            fetchRoadmaps(page, searchtype, search);
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => { setPage(1); fetchRoadmaps(page, searchtype, search); }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="text-sm text-gray-600 mb-2">
                    총 {totalRecords}건 [{page}/{totalpage}페이지]
                </div>

                <div className="datatables">
                    <DataTable<Roadmaps>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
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
                                    <div 
                                        className="cursor-pointer font-bold text-primary hover:text-blue-700" 
                                        onClick={() => handleRowClick(row)}
                                    >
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
                                    <button type="button" className="btn btn-success mx-auto" onClick={() => { HandleRoadmap(record.masterId); handleEditClick(); }}>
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
                        minHeight={250}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 [${page}/${totalpage}]`}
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
                                                    <input 
                                                        id="version" 
                                                        type="text" 
                                                        className="form-input bg-gray-100" 
                                                        value={isEdit ? formRoadmapData.version : new Date().getFullYear() + 1}
                                                        readOnly
                                                    />
                                                </div>
                                                
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        value={isEdit ? formRoadmapData.publishedDate : new Date()}
                                                        options={{ 
                                                            dateFormat: 'Y-m-d',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input"
                                                        onChange={(date) => {
                                                            if (date[0]) {
                                                                const selectedDate = date[0];
                                                                if (isEdit) {
                                                                    setUpdateFormData(prev => ({
                                                                        ...prev,
                                                                        publishedDate: selectedDate.toISOString()
                                                                    }));
                                                                } else {
                                                                    setFormData(prev => ({
                                                                        ...prev,
                                                                        publishedDate: selectedDate.toISOString()
                                                                    }));
                                                                }
                                                            }
                                                        }}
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
                                                            <input ref={fileInputRef} id="fileInput" type="file" accept=".png, .jpeg, .jpg" onChange={handleFileChange} className="hidden" />
                                                            <input
                                                                type="text"
                                                                id="attachment"
                                                                placeholder="No file selected"
                                                                value={file ? file.name : (formRoadmapData?.imageName || 'No file selected')}
                                                                readOnly
                                                                className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                            />
                                                            <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={() => {
                                                                handleRemoveFile();
                                                                if (fileInputRef.current) {
                                                                    fileInputRef.current.value = '';
                                                                }
                                                                setFormRoadmapData(prev => ({
                                                                    ...prev,
                                                                    imageName: null
                                                                }));
                                                                if (isEdit) {
                                                                    setUpdateFormData(prev => ({
                                                                        ...prev,
                                                                        imageName: null
                                                                    }));
                                                                } else {
                                                                    setFormData(prev => ({
                                                                        ...prev,
                                                                        imageName: null
                                                                    }));
                                                                }
                                                            }}>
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
                                                    <select 
                                                        className="form-select"
                                                        value={formRoadmapData.mainCodeId || ''}
                                                        onChange={(e) => {
                                                            if (isEdit) {
                                                                setUpdateFormData(prev => ({
                                                                    ...prev,
                                                                    mainCodeId: Number(e.target.value)
                                                                }));
                                                            } else {
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    mainCodeId: Number(e.target.value)
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="">정책 선택</option>
                                                        <option value="156">2024</option>
                                                        <option value="182">2023</option>
                                                        <option value="183">2022</option>
                                                        <option value="184">2021</option>
                                                        <option value="185">2020</option>
                                                        <option value="186">2019</option>
                                                        <option value="187">2018</option>
                                                        <option value="188">2017</option>
                                                        <option value="189">2011</option>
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
                                                                defaultValue={isEdit ? formRoadmapData.activeFlag : 'N'}
                                                                value="발행"
                                                                checked={formData.activeFlag === 'Y'}
                                                                onChange={() => {
                                                                    handleRadioChange('Y');
                                                                    if (isEdit) {
                                                                        setUpdateFormData(prev => ({
                                                                            ...prev,
                                                                            activeFlag: 'Y'
                                                                        }));
                                                                    } else {
                                                                        setFormData(prev => ({
                                                                            ...prev,
                                                                            activeFlag: 'Y'
                                                                        }));
                                                                    }
                                                                }}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">발행</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="status"
                                                                value="미발행"
                                                                checked={formData.activeFlag === 'N'}
                                                                onChange={() => {
                                                                    handleRadioChange('N');
                                                                    if (isEdit) {
                                                                        setUpdateFormData(prev => ({
                                                                            ...prev,
                                                                            activeFlag: 'N'
                                                                        }));
                                                                    } else {
                                                                        setFormData(prev => ({
                                                                            ...prev,
                                                                            activeFlag: 'N'
                                                                        }));
                                                                    }
                                                                }}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">미발행</span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex items-center ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                                    {!isEdit && (
                                                        // <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleCreate}>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                            등록
                                                        </button>
                                                    )}
                                                    {isEdit && (
                                                        // <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleEditRoadmaps}>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                            수정
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                        {isEdit ? '목록' : '취소'}
                                                    </button>
                                                    {isEdit && (
                                                        // <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => {setDeleteMode(true); handleDeleteRoadmaps(formRoadmapData.masterId)}}>
                                                        <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => {setDeleteMode(true); setModalCheck(true)}}>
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

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog as="div" open={checkmodal} onClose={() => { setModalCheck(false); }}>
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
                                            onClick={() => setModalCheck(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
                                            {deletemode ? '삭제 요청 확인' : createmode ? '등록 요청 확인' : '수정 요청 확인'}
                                        </div>
                                        <div className="p-5">
                                            <p className="text-center">{deletemode ? '삭제를 진행하시겠습니까?' : createmode ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDeleteRoadmaps(formRoadmapData.masterId);
                                                    } else if (createmode) {
                                                        handleCreate();
                                                    } else {
                                                        handleEditRoadmaps();
                                                    }
                                                }}>
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
                                                    취소
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <style jsx>{`
                    :global(.flatpickr-current-month) {
                        display: flex !important;
                        flex-direction: row !important;
                        align-items: center !important;
                        gap: 8px !important;
                    }
                    
                    :global(.flatpickr-current-month .cur-month) {
                        order: 2 !important;
                    }
                    
                    :global(.flatpickr-current-month .numInputWrapper) {
                        order: 1 !important;
                    }
                `}</style>
            </div>
        </>
    );
};

export default RoadmapStrategyMapList;
