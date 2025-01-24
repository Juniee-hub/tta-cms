'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { Utilizationmaps, UtilizationmapsDetails } from '@/types/icts/types';
import { UtilizationmapsDetailUpdateDTORequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { UtilizationmapResponse } from '@/types/icts/types';
import { useRouter } from 'next/navigation';
import { Korean } from "flatpickr/dist/l10n/ko.js";

interface UtilizationmapsRequestDTO {
    title: string;
    version?: number;
    masterCategory: number;
    masterId: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string; // "Y" or "N"
}

const UtilizationMap = () => {
    const router = useRouter();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [showDetailView, setShowDetailView] = useState(false);
    // const [selectedRoadmap, setSelectedRoadmap] = useState<RoadmapData | null>(null);
    // const [detailRecords, setDetailRecords] = useState<DetailData[]>([]);
    const [detailPage, setDetailPage] = useState(1);
    const [detailPageSize, setDetailPageSize] = useState(10);
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    // const [selectedRowDetail, setSelectedRowDetail] = useState<DetailData | null>(null);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [hideCols, setHideCols] = useState<any>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);
    // const [selectedRow, setSelectedRow] = useState<RoadmapData | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<any>(null);
    const [selectedStatus, setSelectedStatus] = useState<string>('미발행');
    const [isEditDetail, setIsEditDetail] = useState(false);
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    //new state
    const { postUtilizationmaps, postUtilizationmap, postUpdateUtilizationmaps, postDeleteUtilizationmaps, postCreateUtilizationmaps, getDetailsUtilizationmaps, deleteDetailsUtilizationmaps, postUpdateDetailUtilizationmaps } = useApiPortals();
    const [utilizationmaps, setUtilizationmaps] = useState<Utilizationmaps[]>([]);
    const [utilizationmapsDetails, setUtilizationmapsDetails] = useState<UtilizationmapsDetails[]>([]);
    const [isEdit, setIsEdit] = useState(false);
    const [utilizationmapssEditId, setUtilizationmapsEditId] = useState<number>(24);
    const [utilizationmapsMasterid, setUtilizationmapsMasterid] = useState<number>(0);
    const highestVersion = Math.max(...utilizationmaps.map((r) => r.version));
    const [selectedCategory, setSelectedCategory] = useState<string>('선택 1');

    const defaultData = {
        masterId: utilizationmapsMasterid,
        masterCategory: utilizationmapssEditId,
        publishedDate: '',
        mainCodeId: 0,
        activeFlag: 'N',
        title: '',
        version: highestVersion + 1,
    };

    const defaultIndiData = {
        masterId: 0,
        version: 0,
        publishedDate: '',
        title: '',
        mainCodeId: 0,
        mainCodeNameKr: '',
        activeFlag: ''
    };

    const [formData, setFormData] = useState<UtilizationmapsRequestDTO>(defaultData);
    const [indiData, setIndiData] = useState<UtilizationmapResponse>(defaultIndiData);

    const cols = [
        { accessor: 'title', title: '제목' },
        { accessor: 'version', title: '버전' },
    ];
    
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);


    const handleDateChange = (date: Date[]) => {
        if (date[0]) {
            const localDate = new Date(date[0]);
            localDate.setHours(0, 0, 0, 0);

            setSelectedDate(localDate);
            setDetailFormData((prev) => ({
                ...prev,
                publishedDate: localDate.toISOString(),
            }));
        }
    };


    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const fetchUtilizationmaps = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword=== null) {
            setSearchType(null);
        }

        const requestData = {
            masterCategory: 24,
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await postUtilizationmaps(requestData, page - 1, pageSize);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
                }));

            setUtilizationmaps(sortedResponse);
            setTotalRecords(response.totalElements)

        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchUtilizationmaps(page);
    }, [page]);

    const fetchUtilizationmap = async (masterId: number) => {
        try {
            const data = await postUtilizationmap({
                masterId: masterId,
            });
            setIndiData(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };
    
    const handleEditClick = async (masterId: number) => {
        try {
            await fetchUtilizationmap(masterId);
            setUtilizationmapsMasterid(masterId);
            setSelectedDate(new Date(indiData.publishedDate));
            setIsEdit(true);
            setShowDialog(true);
        } catch (error) {
            console.error('Error handling edit click:', error);
        }
    };

    const handleEditUtilizationmaps = async () => {
        try {
            const response = await postUpdateUtilizationmaps({
                masterId: defaultData.masterId,
                mainCodeId: defaultData.mainCodeId,
                title: formData.title,
                publishedDate: formData.publishedDate,
                activeFlag: formData.activeFlag,
            });
            console.log('Utilizationmaps created without user details:', response);
            setIsEdit(false);
            setFormData(defaultData);
            setFile(null);
            setShowDialog(false);
            fetchUtilizationmaps(page);
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleRegisterClick = () => {
        setFile(null);
        setIsEdit(false);
        setFormData({
            masterId: 0,
            masterCategory: 24,
            publishedDate: '',
            mainCodeId: 0,
            activeFlag: 'N',
            title: '',
            version: highestVersion + 1,
        });
        setShowDialog(true);
    };

    const handleCreate = async () => {
        try {
            const response = await postCreateUtilizationmaps({
                masterCategory: 24,
                mainCodeId: defaultData.mainCodeId,
                title: formData.title,
                publishedDate: formData.publishedDate,
                activeFlag: formData.activeFlag,
            });
            console.log('Banner created without user details:', response);
            setShowDialog(false);
            setFormData(defaultData);
            setFile(null);
            fetchUtilizationmaps(page);
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleDeleteUtilizationmaps = async (id: number) => {
        try {
            const response = await postDeleteUtilizationmaps({ masterId: id });
            await fetchUtilizationmaps(page);
            setShowDialog(false);
            return response;
        } catch (error) {
            console.error('Error deleting roadmap:', error);
        }
    };

    const handleDeleteDetailsUtilizationmaps = async (id: number) => {
        try {
            await deleteDetailsUtilizationmaps({ detailId: id });
            const updatedDetails = await getDetailsUtilizationmaps({
                masterId: utilizationmapsMasterid,
                searchType: 'title',
                keyword: '',
            });
            setUtilizationmapsDetails(updatedDetails.content);
            setShowDialogDetail(false);
        } catch (error) {
            console.error('Error deleting details:', error);
        }
    };

    const [detailFormData, setDetailFormData] = useState({
        detailId: 0,
        version: '',
        title: '',
        publishedDate: '',
        writer: '',
        downloadCount: 0,
        fileDownloadApi: '',
        fileViewerApi: '',
        subCodeId: 0,
        department: ''
    });


    const handleUpdateDetailsUtilizationmaps = async () => {

        try {
            await postUpdateDetailUtilizationmaps(file, {
                detailId: detailFormData.detailId,
                title: detailFormData.title,
                subCodeId: detailFormData.subCodeId,
                writer: detailFormData.writer,
                department: selectedCategory
            });
            const updatedDetails = await getDetailsUtilizationmaps({
                masterId: utilizationmapsMasterid,
                searchType: 'title',
                keyword: '',
            });
            setUtilizationmapsDetails(updatedDetails.content);
            setFile(null);
            setShowDialogDetail(false);
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialogDetail(false);
        }
    };



    useEffect(() => {
        if (isEdit && !selectedDate) {
            setSelectedDate(new Date());
        }
    }, [isEdit]);

    useEffect(() => {
        setPage(1);
    }, [pageSize, search]);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    // Add handleInputChange function
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleDetailInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setDetailFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const openAddDialog = () => {
        // setSelectedRow(null);
        setSelectedDate(undefined);
        setSelectedStatus('발행');
        setFile(null);
        setIsEdit(false);
        setShowDialog(true);
    };

    const openEditDialogDetail = (row: any) => {
        setSelectedDate(new Date(row.publishedDate || new Date()));
        setDetailFormData({
            detailId: row.detailId || 0,
            version: row.version || '',
            title: row.title || '',
            publishedDate: row.publishedDate || '',
            writer: row.writer || '',
            downloadCount: row.downloadCount || 0,
            fileDownloadApi: row.fileDownloadApi || '',
            fileViewerApi: row.fileViewerApi || '',
            subCodeId: row.subCodeId || 0,
            department: row.department || '',
        });
        setIsEditDetail(true);
        setShowDialogDetail(true);
    };


    const openAddDialogDetail = () => {
        // setSelectedRowDetail(null);
        setSelectedDate(undefined);
        setFile(null);
        setIsEditDetail(false);
        setShowDialogDetail(true);
    };

    const handleTitleClick = async (row: Utilizationmaps) => {
        setUtilizationmapsMasterid(row.masterId);
        // const data = await getDetailsUtilizationmaps({
        //     masterId: row.masterId,
        //     searchType: 'title',
        //     keyword: '',
        // });
        // setUtilizationmapsDetails(data.content);
        router.push(`/apps/utilization-map/${row.masterId}`); // 새로운 페이지로 이동
        // setShowDetailView(true);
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

    const handleBack = () => {
        setShowDetailView(false);
    };

    console.log(detailFormData)
    
    return (
        <>
            {!showDetailView ? (
                <div className="panel mt-6">
                    <div className="flex justify-between items-center mb-5">
                        <div className="flex items-center gap-2">
                            <select
                                className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                value={searchtype}
                                onChange={(e) => setSearchType(e.target.value)}
                            >
                                {cols.map((col, i) => (
                                    <option key={i} value={col.accessor}>
                                        {col.title}
                                    </option>
                                ))}
                            </select>

                            <div className="flex w-full">
                                <input 
                                    type="text" 
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none w-full" 
                                    placeholder="검색어 입력" 
                                    value={search} 
                                    onChange={(e) => setSearch(e.target.value)} 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setPage(1);
                                            fetchUtilizationmaps(page, searchtype, search);
                                        }
                                    }}
                                />
                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => { setPage(1); fetchUtilizationmaps(page, searchtype, search); }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>

                        <button type="button" className="btn btn-primary" onClick={openAddDialog}>
                            등록
                        </button>
                    </div>

                    <div className="datatables">
                        <DataTable<Utilizationmaps>
                            className="table-hover whitespace-nowrap"
                            records={utilizationmaps}
                            columns={[
                                { accessor: 'order', title: 'No.', textAlign: 'center', width: '5%' },
                                { accessor: 'version', title: '버전', textAlign: 'center', width: '10%' },
                                {
                                    accessor: 'title',
                                    title: '제목',
                                    render: (row) => (
                                        <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => handleTitleClick(row)}>
                                            {row.title}
                                        </div>
                                    ),
                                    textAlign: 'center',
                                    width: '50%'
                                },
                                {
                                    accessor: 'publishedDate', 
                                    title: '발행일',
                                    textAlign: 'center',
                                    width: '20%',
                                    render: ({ publishedDate }) =>
                                        new Date(publishedDate).toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        }),
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    render: (record: Utilizationmaps) => (
                                        <button
                                            type="button"
                                            className="btn btn-success mx-auto"
                                            onClick={() =>
                                                handleEditClick(record.masterId)
                                            }
                                        >
                                            수정
                                        </button>
                                    ),
                                    textAlign: 'center',
                                    width: '15%'
                                },
                            ]}
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            minHeight={250}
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
                                                {isEdit ? '활용맵 상위 수정' : '활용맵 상위 등록'}
                                            </div>
                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0" htmlFor="version">
                                                            Ver.
                                                        </label>
                                                        <input id="version" type="text" className="form-input" value={isEdit ? indiData.version : defaultData.version} disabled />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0">
                                                            발행일
                                                        </label>
                                                        <Flatpickr
                                                            value={isEdit ? indiData.publishedDate : ''}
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
                                                            onChange={handleDateChange}
                                                            placeholder="2024-10-20"
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0" htmlFor="title">
                                                            제목
                                                        </label>
                                                        <input id="title" type="text" placeholder="제목을 입력해주세요." className="form-input" value={isEdit ? indiData.title : ''} onChange={(e) => handleInputChange(e)} />
                                                    </div>
                                                    
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0">
                                                            정책
                                                        </label>
                                                        <select 
                                                            className="form-select"
                                                            value={isEdit ? indiData.mainCodeId : ''}
                                                            onChange={(e) => setFormData(prev => ({
                                                                ...prev,
                                                                mainCodeId: Number(e.target.value)
                                                            }))}
                                                        >
                                                            <option value=''>정책을 선택해주세요.</option>
                                                            <option value='308'>2024</option>
                                                            <option value='240'>2023</option>
                                                            <option value='241'>2022</option>
                                                            <option value='242'>2021</option>
                                                            <option value='243'>2020</option>
                                                            <option value='244'>2019</option>
                                                            <option value='245'>2018</option>
                                                            <option value='246'>2017</option>
                                                            <option value='247'>2016</option>
                                                            <option value='248'>2015</option>
                                                            <option value='249'>2014</option>
                                                            <option value='250'>2013</option>
                                                            <option value='251'>2012</option>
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
                                                                    defaultValue={isEdit ? indiData.activeFlag : 'N'}
                                                                    value="발행"
                                                                    checked={indiData.activeFlag === 'Y'}
                                                                    onChange={() => handleRadioChange('Y')}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">발행</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value="미발행"
                                                                    checked={indiData.activeFlag === 'N'}
                                                                    onChange={() => handleRadioChange('N')}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">미발행</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex items-center   ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={isEdit ? handleEditUtilizationmaps : handleCreate}>
                                                            {isEdit ? '수정' : '등록'}
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                            {isEdit ? '목록' : '취소'}
                                                        </button>
                                                        {isEdit && (
                                                            <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => handleDeleteUtilizationmaps(indiData.masterId)}>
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
                                    <ul className="!min-w-[140px]">
                                        {cols.map((col, i) => (
                                            <li
                                                key={i}
                                                className="flex flex-col"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <div className="flex items-center px-4 py-1">
                                                    <label className="mb-0 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={!hideCols.includes(col.accessor)}
                                                            className="form-checkbox"
                                                            defaultValue={col.accessor}
                                                            onChange={(event) => {
                                                                setHideCols(event.target.value);
                                                                showHideColumns(col.accessor, event.target.checked);
                                                            }}
                                                        />
                                                        <span>{col.title}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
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
                        className="table-hover whitespace-nowrap"
                        records={utilizationmapsDetails}
                        columns={[
                            {
                                accessor: 'detailId',
                                title: 'NO',
                                width: 70,
                                textAlign: 'center',
                                render: ({ detailId }) => <div className="text-center">{detailId}</div>,
                            },
                            {
                                accessor: 'version',
                                title: 'Ver.',
                                width: 100,
                                textAlign: 'center',
                                render: ({ version }) => <div className="text-center">{version}</div>,
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                textAlign: 'center',
                                render: (row: any) => (
                                    <div className="cursor-pointer text-primary hover:text-blue-600" onClick={() => openEditDialogDetail(row)}>
                                        {row.title}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'publishedDate',
                                title: '발행일',
                                width: 100,
                                textAlign: 'center',
                                render: ({ publishedDate }) => (
                                    <div className="text-center">
                                        {new Date(publishedDate).toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        })}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'writer',
                                title: '저자',
                                width: 100,
                                textAlign: 'center',
                                render: ({ writer }) => <div className="text-center">{writer}</div>,
                            },
                            {
                                accessor: 'downloadCount',
                                title: '다운수',
                                width: 100,
                                textAlign: 'center',
                                render: ({ downloadCount }) => <div className="text-center">{downloadCount}</div>,
                            },
                            {
                                accessor: 'pdf',
                                title: 'PDF보기',
                                width: 100,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex justify-center">
                                        {row.fileViewerApi && (
                                            <button
                                                onClick={() => {
                                                    setPdfUrl(row.fileViewerApi);
                                                    setIsOpenPDF(true);
                                                }}
                                                className="hover:text-blue-500"
                                            >
                                                <IconPdf />
                                            </button>
                                        )}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'file',
                                title: '파일',
                                width: 100,
                                textAlign: 'center',
                                render: (row) => <div className="flex justify-center">{row.fileDownloadApi && <IconPdf />}</div>,
                            },
                        ]}
                        totalRecords={utilizationmapsDetails.length}
                        recordsPerPage={detailPageSize}
                        page={detailPage}
                        onPageChange={(p) => setDetailPage(p)}
                        minHeight={250}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                    />

                    <div className="absolute bottom-8 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialogDetail}>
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
                                                    {pdfUrl ? <iframe src={pdfUrl} className="h-full w-full" title="PDF Document" /> : <div className="text-center">No PDF Available</div>}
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
                                                {isEditDetail ? '활용맵 하위 컨텐츠 상세' : '활용맵 하위 컨텐츠 등록'}
                                            </div>
                                            <div className="p-5 sm:p-8">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                            구분
                                                        </label>
                                                        <input id="version" type="text" className="form-input" value={detailFormData.version} placeholder="표준화 활용맵(고정)" readOnly />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                            발행일
                                                        </label>
                                                        <Flatpickr
                                                            value={selectedDate}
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
                                                            onChange={handleDateChange}
                                                            placeholder="날짜를 선택하세요"
                                                            readOnly
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                            카테고리
                                                        </label>
                                                        <select
                                                            className="form-select"
                                                            value={selectedCategory}
                                                            onChange={(e) => setSelectedCategory(e.target.value)}
                                                        >
                                                            <option value="선택 1">선택 1</option>
                                                            <option value="선택 2">선택 2</option>
                                                        </select>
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
                                                            value={detailFormData.title}
                                                            onChange={handleDetailInputChange}
                                                        />
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="author">
                                                            저자
                                                        </label>
                                                        <input id="writer" type="text" placeholder="TTA" className="form-input" value={detailFormData.writer} onChange={handleDetailInputChange} />
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="department">
                                                            소속
                                                        </label>
                                                        <input
                                                            id="department"
                                                            type="text"
                                                            placeholder="표준기획단"
                                                            className="form-input"
                                                            value={detailFormData.fileViewerApi}
                                                            onChange={handleDetailInputChange}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                                                            첨부파일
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
                                                                {file && (
                                                                    <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                        파일삭제
                                                                    </button>
                                                                )}
                                                            </div>

                                                            <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">* 첨부파일 용량제한 : 700Mb 이하</div>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex flex-col items-center sm:flex-row ${isEditDetail ? 'justify-center' : 'justify-end'}`}>
                                                        <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleUpdateDetailsUtilizationmaps}>
                                                            {isEditDetail ? '수정' : '등록'}
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialogDetail(false)}>
                                                            {isEditDetail ? '목록' : '취소'}
                                                        </button>
                                                        {isEditDetail && (
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                                onClick={() => {
                                                                    if (detailFormData.detailId) {
                                                                        handleDeleteDetailsUtilizationmaps(detailFormData.detailId);
                                                                        setShowDialogDetail(false);
                                                                    }
                                                                }}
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
        </>
    );
};

export default UtilizationMap;
