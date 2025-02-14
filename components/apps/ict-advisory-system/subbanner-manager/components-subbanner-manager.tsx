'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { DEXT5Editor } from 'dext5editor-react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetBannersRequestDTO, UpdateBannerRequestDTO } from '@/types/advisorySystem/parameters';
import { Banners, GetBannerResponse } from '@/types/advisorySystem/types';


const defaultFormData : (GetBannerResponse & UpdateBannerRequestDTO) =  {
    bannerId: 0,
    siteCodeId: 4,
    siteCodeIdName: '',
    title: '',
    url: '',
    activeFlag: 'Y',
    displayOrder: 1,
    imageInfoList: [],
    deleteFileIds: [],
}

const SubbannerManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<Banners[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [modal, setModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    const [formData, setFormData] = useState(defaultFormData);

    const {postGetBanners, postGetBanner, postCreateBanner, postUpdateBanner, postDeleteBanner} = useApiAdvisorySystem();

    // 필터 상태 추가
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState({
        title: '',
        url: '',
    });

    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const resetFilters = () => {
        setFilters({
            title: '',
            url: '',
        });
        setPage(1);
        fetchGetBanners();
    };

    const handleSearch = () => {
        setPage(1);
        fetchGetBanners();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const fetchGetBanners = async () => {
        const request: GetBannersRequestDTO = {
            title: filters.title,
            url: filters.url,
        };

        try {
            const response = await postGetBanners(request, page-1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error(error);
        }
    };

    const getBannerInfo = async (bannerId: number) => {
        const request = {
            bannerId: bannerId,
        };

        try {
            const response = await postGetBanner(request);
            setFormData({...response, deleteFileIds: []});

        } catch (error) {
            console.error(error);
        }
    };

    const handleCreateBanner = async () => {
        const request = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            const response = await postCreateBanner(selectedFile, request);
            setModal(false);
            fetchGetBanners();
            handleResetData();
        } catch (error) {
            console.error(error);
        }
    }   

    const handleUpdateBanner = async () => {
        const request = {
            bannerId: formData.bannerId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
            deleteFileIds: formData.deleteFileIds,
        }

        try {
            const response = await postUpdateBanner(selectedFile, request);
            setModal(false);
            fetchGetBanners();
            handleResetData();
        } catch (error) {
            console.error(error);
        }
    }   

    const handleDeleteBanner = async () => {
        const request = {
            bannerId: formData.bannerId,
        }

        try {
            const response = await postDeleteBanner(request);
            setModal(false);
            fetchGetBanners();
            handleResetData();
        } catch (error) {
            console.error(error);
        }
    }

    const handleResetData = () => {
        setFormData(defaultFormData);
        setSelectedFile(null);
    }

    useEffect(() => {
        fetchGetBanners();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);


    const handleRowClick = (row: Banners) => {
        setIsEditMode(true);
        setModal(true);
        getBannerInfo(row.bannerId);
    };

    const handleCreate = () => {
        setIsEditMode(false);
        setModal(true);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            
            // 편집 모드이고 기존 이미지가 있는 경우
            if (isEditMode && formData.imageInfoList?.[0]) {
                // 기존 이미지 ID를 deleteFileIds에 추가
                const imageId = parseInt(formData.imageInfoList[0].imageApi.split("/").pop() || '0');
                setFormData({
                    ...formData,
                    deleteFileIds: [...formData.deleteFileIds, imageId],
                    imageInfoList: [{
                        imageName: file.name,
                        imageApi: '',
                    }]
                });
            } else {
                // 새로운 파일 정보로 업데이트
                setFormData({
                    ...formData,
                    imageInfoList: [{
                        imageName: file.name,
                        imageApi: '',
                    }]
                });
            }
        }
    };

    const handleDeleteImage = () => {
        if (isEditMode && formData.imageInfoList?.[0]) {
            // 기존 이미지를 삭제하는 경우 deleteFileIds에 추가
            setFormData({
                ...formData,
                deleteFileIds: [...formData.deleteFileIds, parseInt(formData.imageInfoList[0].imageApi.split("/").pop() || '0')],
                imageInfoList: []
            });
        } else {
            // 새로 업로드한 이미지를 삭제하는 경우
            setSelectedFile(null);
            setFormData({
                ...formData,
                imageInfoList: []
            });
        }
        
        // 파일 입력창 초기화
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5">
                    <div className="flex flex-wrap gap-4">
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
                                        <label className="w-32 text-sm font-medium">제목</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.title}
                                            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="제목 검색어 입력"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">URL</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.url}
                                            onChange={(e) => setFilters({ ...filters, url: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="URL 검색어 입력"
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
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                textAlign: 'center',
                                width: 50,
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>배너명</div>,
                                textAlign: 'left',
                                width: 200,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            // {
                            //     accessor: 'bannerType',
                            //     title: '배너타입',
                            //     textAlign: 'center',
                            // width: 75,
                            // },
                            {
                                accessor: 'url',
                                title: 'URL',
                                textAlign: 'center',
                                width: 75,
                                render: (row) => (
                                    <div className="text-center break-words">
                                        {row.url}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'displayOrder',
                                title: '표출 순서',
                                textAlign: 'center',
                                width: 75,

                            },
                            {
                                accessor: 'activeFlag',
                                title: '표시 여부',
                                textAlign: 'center',
                                width: 75,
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
                    />
                </div>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleCreate}>
                        등록
                    </button>
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => {
                        setModal(false);
                        handleResetData();
                    }}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-3xl overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setModal(false);
                                                handleResetData();
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>

                                        <h1 className="mt-6 text-center text-2xl font-bold">
                                            {isEditMode ? '배너 상세' : '배너 등록'}
                                        </h1>

                                        <div className="flex flex-col gap-4 p-4 md:p-6">
                                            <div className="flex flex-col gap-4">
                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">배너명</label>
                                                    <input
                                                        type="text"
                                                        className="form-input flex-1"
                                                        value={formData.title}
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                        placeholder="배너명을 입력하세요"
                                                    />
                                                </div>

                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">링크 URL</label>
                                                    <input
                                                        type="text"
                                                        className="form-input flex-1"
                                                        value={formData.url}
                                                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                                        placeholder="링크 URL을 입력하세요"
                                                    />
                                                </div>

                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">표출 순서</label>
                                                    <input
                                                        type="text"
                                                        className="form-input flex-1"
                                                        value={formData.displayOrder}
                                                        onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                                                        placeholder="표출 순서를 입력하세요"
                                                    />
                                                </div>

                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">표시 여부</label>
                                                    <div className="flex gap-4 flex-1">
                                                        <label className="inline-flex cursor-pointer">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="fixedStatus"
                                                                value="Y"
                                                                checked={formData.activeFlag === 'Y'}
                                                                onChange={(e) => setFormData({
                                                                    ...formData,
                                                                    activeFlag: e.target.value
                                                                })}
                                                            />
                                                            <span className="ml-2">사용</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="fixedStatus"
                                                                value="N"
                                                                checked={formData.activeFlag === 'N'}
                                                                onChange={(e) => setFormData({
                                                                    ...formData,
                                                                    activeFlag: e.target.value
                                                                })}
                                                            />
                                                            <span className="ml-2">미사용</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">이미지 첨부</label>
                                                    <div className="flex flex-1 gap-2">
                                                        {formData.imageInfoList?.[0] ? (
                                                            <div className="flex flex-1 items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                                                                >
                                                                    파일 변경
                                                                </button>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={formData.imageInfoList[0].imageName}
                                                                    readOnly
                                                                    placeholder="이미지 배너 파일 업로드 및 선택"
                                                                />
                                                                <input
                                                                    type="file"
                                                                    className="hidden"
                                                                    accept="image/*"
                                                                    onChange={handleFileChange}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-danger"
                                                                    onClick={handleDeleteImage}
                                                                >
                                                                    삭제
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <div className="flex flex-1 items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                                                                >
                                                                    파일 선택
                                                                </button>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={selectedFile?.name || ''}
                                                                    readOnly
                                                                    placeholder="이미지 배너 파일 업로드 및 선택"
                                                                />
                                                                <input
                                                                    type="file"
                                                                    className="hidden"
                                                                    accept="image/*"
                                                                    onChange={handleFileChange}
                                                                />
                                                                {selectedFile && (
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-danger"
                                                                        onClick={handleDeleteImage}
                                                                    >
                                                                        삭제
                                                                    </button>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4 flex items-center justify-center gap-2 mt-4">
                                            {isEditMode ? (
                                                <button type="button" className="btn btn-primary text-white" onClick={handleUpdateBanner}>수정</button>
                                            ) : (
                                                <button type="button" className="btn btn-primary text-white" onClick={handleCreateBanner}>등록</button>
                                            )}
                                            <button
                                                type="button"
                                                className="btn btn-success text-white"
                                                onClick={() => {
                                                    setModal(false);
                                                    handleResetData();
                                                }}
                                            >
                                                목록
                                            </button>
                                            {isEditMode && (
                                                <button type="button" className="btn btn-danger text-white" onClick={handleDeleteBanner}>삭제</button>
                                            )}
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </div>
    );
};

export default SubbannerManagerListTable;
