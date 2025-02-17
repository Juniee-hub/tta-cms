'use client';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { Roadmaps, Roadmap, CodeIdResponse } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";

interface RoadmapRequestDTO {
    masterId?: number;  // Optional for create, required for update
    masterCategory: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string;
    fileDeleteFlag?: string;  // Optional for create, required for update
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'version', title: '버전' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
}

let fixedFilters = defaultFilters;

const RoadmapStrategyMapList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<any>(null);

    const {
        postRoadmaps,
        postRoadmap,
        getRoadmapImage,
        getRoadmapCodedId,
        postUpdateRoadmaps,
        postCreateRoadmaps,
        postDeleteRoadmaps,
    } = useApiPortals();

    const [roadmaps, setRoadmaps] = useState<Roadmaps[]>([]);
    const [roadmapsEditId, setRoadmapsEditId] = useState<number>(0);
    const [showDialog, setShowDialog] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    const [totalpage, setTotalpage] = useState<number>(0);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const defaultData: RoadmapRequestDTO & Partial<Roadmap> = {
        masterCategory: 23,
        publishedDate: new Date().toISOString(),
        mainCodeId: 0,
        activeFlag: 'N',
        fileDeleteFlag: 'N',
        version: 0,
        imageName: null,
    };

    const [formData, setFormData] = useState<RoadmapRequestDTO & Partial<Roadmap>>(defaultData);
    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);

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
            setFormData((prev) => ({
                ...prev,
                fileDeleteFlag: 'Y',
            }));
        }
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const fetchRoadmaps = async (page: number, searchType = searchtype, keyword = search) => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);
        
        setFormData(defaultData);

        setRoadmaps([]);
        if (keyword=== null) {
            setSearchType(null);
        }

        const requestData = {
            masterCategory: 23, // Default category
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const data = await postRoadmaps(requestData, page - 1, pageSize);
            setRoadmaps(data.content);
            setTotalRecords(data.totalElements);
            setTotalpage(data.totalPages);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    const fetchMainCodeList = async () => {

        const requestData = {
            upCodeId: 155,
        };

        try {
            const data = await getRoadmapCodedId(requestData);
            setMainCodeList(data);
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
            setFormData({
                ...data,
                masterCategory: 23,
                publishedDate: data.publishedDate,
                mainCodeId: data.mainCodeId,
                activeFlag: data.activeFlag,
                fileDeleteFlag: 'N'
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
        fetchRoadmaps(page);
        fetchMainCodeList();
    }, [page, pageSize]);


    const handleEditClick = () => {
        setRoadmapsEditId(formData.masterId || 0);
        setSelectedDate(new Date(formData.publishedDate));
        setIsEdit(true);
        setShowDialog(true);
    };

    const handleEditRoadmaps = async () => {
        try {
            const updateDTO = {
                ...formData,
                masterId: formData.masterId || 0,
                fileDeleteFlag: formData.fileDeleteFlag || 'N'
            };
            const response = await postUpdateRoadmaps(file, updateDTO);
            setIsEdit(false);
            fetchRoadmaps(page);
            setShowDialog(false);
        } catch (error) {
            console.error('Error updating banner:', error);
            setShowDialog(false);
        }
    };

    const handleRegisterClick = () => {
        setFile(null);
        setIsEdit(false);
        setFormData({
            ...defaultData,
            masterCategory: 23, // Get last 2 digits
        });
        setDeleteMode(false);
        setCreateMode(true);
        setShowDialog(true);
    };

    const handleCreate = async () => {
        const { masterId, fileDeleteFlag, ...createDTO } = formData; // Omit update-specific fields
        try {
            const response = await postCreateRoadmaps(file, createDTO);
            console.log('Banner created without user details:', response);
            setShowDialog(false);
            await fetchRoadmaps(page);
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

    const handleRowClick = (row: Roadmaps) => {
        window.location.href = `/apps/roadmap-strategymap/${row.masterId}-${row.version}`;
    };

    const resetFormData = () => {
        setFile(null);
        setIsEdit(false);
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);
        setFormData(defaultData);
        setShowDialog(false);
    };

    useEffect(() => {
        fetchRoadmaps(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };
        fetchRoadmaps(page);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchRoadmaps(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchRoadmaps(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">검색 조건</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.searchType}
                                        onChange={(e) => setFilters({ ...filters, searchType: e.target.value })}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="text"
                                        className="form-input flex-1 ml-2 h-10"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
{/* 
                <div className="text-sm text-gray-600 mb-2">
                    총 {totalRecords}건 [{page}/{totalpage}페이지]
                </div> */}
{/* 
                <div className="mb-4 text-right">
                    <button 
                        className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white"
                        onClick={handleRegisterClick} 
                    >
                        <span>등록</span>
                    </button>
                </div> */}

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleRegisterClick}>
                        등록
                    </button>
                </div>

                <div className="datatables">
                    <DataTable<Roadmaps>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={roadmaps}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'fileApi',
                                title: '이미지',
                                width: 120,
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
                                title: '버전',
                                width: 120,
                                textAlign: 'center',
                                render: ({ version }) => `${version}`,
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 400,
                                textAlign: 'left',
                                render: (row) => (
                                    <div 
                                        className="cursor-pointer font-bold text-primary hover:text-blue-700 break-words whitespace-normal" 
                                        onClick={() => handleRowClick(row)}
                                    >
                                        {row.title}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'publishedDate',
                                title: '발행일',
                                width: 120,
                                textAlign: 'center',
                                render: ({ publishedDate }) => 
                                    new Date(publishedDate).toISOString().split('T')[0], // 'YYYY-MM-DD' 형식으로 변환
                            },
                            {
                                accessor: 'activeFlag',
                                title: '발행여부',
                                width: 120,
                                textAlign: 'center',
                                render: (row: Roadmaps) => 
                                    <div className="text-center">
                                        {row.activeFlag === 'Y' ? '발행' : '미발행'}
                                    </div>,
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 120,
                                textAlign: 'center',
                                render: (record: Roadmaps) => (
                                    <button type="button" className="btn btn-success mx-auto" onClick={() => { HandleRoadmap(record.masterId); handleEditClick(); }}>
                                        수정
                                    </button>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setPage(1);
                                else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setPage(page - 1);
                                else if (control === 'next') setPage(page + 1);
                            }
                        })}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 [${page}/${totalpage}]`}
                    />
                </div>

                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => {resetFormData(); setShowDialog(false); }} className="relative z-50">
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
                                                        버전
                                                    </label>
                                                    <input 
                                                        id="version" 
                                                        type="text" 
                                                        className="form-input bg-gray-100" 
                                                        value={isEdit ? formData.version : new Date().getFullYear() + 1}
                                                        readOnly
                                                    />
                                                </div>
                                                
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        value={isEdit ? formData.publishedDate : new Date()}
                                                        options={{ 
                                                            dateFormat: 'Y-m-d',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            enableTime: false,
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
                                                                const selectedDate = new Date(date[0].getTime() + 9 * 60 * 60 * 1000); // Add 9 hours for KST
                                                                if (isEdit) {
                                                                    setFormData(prev => ({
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
                                                            <button type="button" className="btn btn-info shrink-0 rounded-md" onClick={handleUploadClick}>
                                                                파일선택
                                                            </button>
                                                            <input ref={fileInputRef} id="fileInput" type="file" accept=".png, .jpeg, .jpg" onChange={(e) => {
                                                                handleFileChange(e);
                                                                if (formData?.imageName) {
                                                                    setFormData(prev => ({
                                                                        ...prev,
                                                                        fileDeleteFlag: "Y"
                                                                    }));
                                                                }
                                                            }} className="hidden" />
                                                            <input
                                                                type="text"
                                                                id="attachment"
                                                                placeholder="선택된 파일이 없습니다."
                                                                value={file ? file.name : (formData?.imageName || '선택된 파일이 없습니다.')}
                                                                readOnly
                                                                className={`form-input rounded-md ${file && 'rounded-none'}`}
                                                            />
                                                            <button type="button" className="btn btn-danger shrink-0 rounded-md" onClick={() => {
                                                                handleRemoveFile();
                                                                if (fileInputRef.current) {
                                                                    fileInputRef.current.value = '';
                                                                }
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    imageName: null
                                                                }));
                                                                if (isEdit) {
                                                                    setFormData(prev => ({
                                                                        ...prev,
                                                                        imageName: null,
                                                                        fileDeleteFlag: "Y"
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
                                                        value={formData.mainCodeId || ''}
                                                        onChange={(e) => {
                                                            if (!isEdit) {
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    mainCodeId: Number(e.target.value)
                                                                }));
                                                            }
                                                        }}
                                                        disabled={isEdit}
                                                    >
                                                        <option value="" hidden={true}>정책 선택</option>
                                                        {mainCodeList.map((code) => (
                                                            <option key={code.codeId} value={code.codeId}>
                                                                {code.codeKrName}
                                                            </option>
                                                        ))}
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
                                                                value="발행"
                                                                checked={formData.activeFlag === 'Y'}
                                                                onChange={() => {
                                                                    handleRadioChange('Y');
                                                                    if (isEdit) {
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
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                            등록
                                                        </button>
                                                    )}
                                                    {isEdit && (
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                            수정
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                        {isEdit ? '목록' : '취소'}
                                                    </button>
                                                    {isEdit && (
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
                                            <div className="mt-8 flex items-center justify-center">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDeleteRoadmaps(formData.masterId || 0);
                                                        setModalCheck(false);
                                                    } else if (createmode) {
                                                        handleCreate();
                                                        setModalCheck(false);
                                                    } else {
                                                        handleEditRoadmaps();
                                                        setModalCheck(false);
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
