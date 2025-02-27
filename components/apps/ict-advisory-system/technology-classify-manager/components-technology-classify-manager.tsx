'use client';

import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from 'react-redux';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    GetTechCatesResponse,
    TechCates,
    GetTechCateDetailResponse,
    GetMainCatesResponse,
    MainCates,
    GetMainCateDetailResponse,
    GetsubCatesResponse,
    SubCates,
    GetSubCateDetailResponse,
} from '@/types/advisorySystem/types';
import {
    GetTechCatesRequestDTO,
    GetTechCateDetailRequestDTO,
    UpdateTechCateDetailRequestDTO,
    CreateTechCateDetailRequestDTO,
    GetMainCatesRequestDTO,
    UpdateMainCateDisplayOrderRequestDTO,
    UpdateMainCateRequestDTO,
    CreateMainCateRequestDTO,
    GetSubCatesRequestDTO,
    UpdateSubCateRequestDTO,
    CreateSubCateRequestDTO,
} from '@/types/advisorySystem/parameters';
import { Korean } from 'flatpickr/dist/l10n/ko.js';

const defaultFilters = {
    keyword: '',
};

let fixedFilters = defaultFilters;

const TechnologyClassifyManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [techCatesList, setTechCatesList] = useState<TechCates[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedCode, setSelectedCode] = useState<TechCates | null>(null);
    const [selectedCodeDetail, setSelectedCodeDetail] = useState<GetTechCateDetailResponse | null>(null);
    const [updateCodeRequest, setUpdateCodeRequest] = useState<UpdateTechCateDetailRequestDTO | null>(null);
    const [createCodeRequest, setCreateCodeRequest] = useState<CreateTechCateDetailRequestDTO | null>(null);

    const [pageCopy, setPageCopy] = useState(1);
    const PAGE_SIZES_COPY = [10, 20, 30, 50, 100];
    const [pageSizeCopy, setPageSizeCopy] = useState(PAGE_SIZES_COPY[0]);
    const [techCatesListCopy, setTechCatesListCopy] = useState<TechCates[]>([]);
    const [totalRecordsCopy, setTotalRecordsCopy] = useState(0);

    const [pageMainCate, setPageMainCate] = useState(1);
    const PAGE_SIZES_MAIN_CATE = [10, 20, 30, 50, 100];
    const [pageSizeMainCate, setPageSizeMainCate] = useState(PAGE_SIZES_MAIN_CATE[0]);
    const [mainCateList, setMainCateList] = useState<MainCates[]>([]);
    const [totalRecordsMainCate, setTotalRecordsMainCate] = useState(0);
    const [selectedCodeMainCate, setSelectedCodeMainCate] = useState<MainCates | null>(null);
    const [selectedCodeDetailMainCate, setSelectedCodeDetailMainCate] = useState<GetMainCateDetailResponse | null>(null);
    const [updateCodeRequestMainCate, setUpdateCodeRequestMainCate] = useState<UpdateMainCateRequestDTO | null>(null);
    const [createCodeRequestMainCate, setCreateCodeRequestMainCate] = useState<CreateMainCateRequestDTO | null>(null);

    const [pageSubCate, setPageSubCate] = useState(1);
    const PAGE_SIZES_SUB_CATE = [10, 20, 30, 50, 100];
    const [pageSizeSubCate, setPageSizeSubCate] = useState(PAGE_SIZES_SUB_CATE[0]);
    const [subCateList, setSubCateList] = useState<SubCates[]>([]);
    const [totalRecordsSubCate, setTotalRecordsSubCate] = useState(0);
    const [selectedCodeSubCate, setSelectedCodeSubCate] = useState<SubCates | null>(null);
    const [selectedCodeDetailSubCate, setSelectedCodeDetailSubCate] = useState<GetSubCateDetailResponse | null>(null);
    const [updateCodeRequestSubCate, setUpdateCodeRequestSubCate] = useState<UpdateSubCateRequestDTO | null>(null);
    const [createCodeRequestSubCate, setCreateCodeRequestSubCate] = useState<CreateSubCateRequestDTO | null>(null);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'number',
        direction: 'asc',
    });
    const [modal, setModal] = useState(false); // 기술분류 수정/등록
    const [modal1, setModal1] = useState(false); // 대분류 상세
    const [modal2, setModal2] = useState(false); // 대분류 관리
    const [popup, setPopup] = useState(false); // 기술분류 등록
    const [popup1, setPopup1] = useState(false); // 대분류 등록
    const [isEdit, setIsEdit] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const {
        postGetTechCates,
        postGetTechCateDetail,
        postUpdateTechCate,
        postCreateTechCate,
        postGetMainCates,
        postUpdateMainCateDisplayOrder,
        postGetMainCate,
        postUpdateMainCate,
        postCreateMainCate,
        postGetSubCates,
        postGetSubCate,
        postUpdateSubCate,
        postCreateSubCate,
    } = useApiAdvisorySystem();

    const cols = [{ accessor: 'CODE_NAME_KR', title: '기술분류명' }];

    const [techCatesSearch, setTechCatesSearch] = useState<string>('');
    const [techCatesSearchType, setTechCatesSearchType] = useState<string | null>(cols[0].accessor);
    const [techCatesSearchCopy, setTechCatesSearchCopy] = useState<string>('');
    const [techCatesSearchTypeCopy, setTechCatesSearchTypeCopy] = useState<string | null>(cols[0].accessor);

    const fetchTechCatesData = async () => {
        let reqDTO: GetTechCatesRequestDTO = {
            searchType: fixedFilters.keyword ? 'CODE_NAME_KR' : '',
            keyword: fixedFilters.keyword ? fixedFilters.keyword : '',
        };

        try {
            const response = await postGetTechCates(reqDTO, page - 1, pageSize);
            setTechCatesList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchTechCatesDataCopy = async (searchType = techCatesSearchTypeCopy, keyword = techCatesSearchCopy) => {
        let reqDTO: GetTechCatesRequestDTO = {
            searchType: searchType || '',
            keyword: keyword || '',
        };

        try {
            const response = await postGetTechCates(reqDTO, pageCopy - 1, pageSizeCopy);
            setTechCatesListCopy(response.content);
            setTotalRecordsCopy(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchTechCateDetailData = async (codeId: number) => {
        let reqDTO: GetTechCateDetailRequestDTO = {
            codeId: codeId,
        };

        try {
            const response = await postGetTechCateDetail(reqDTO);
            setSelectedCodeDetail(response);
            setUpdateCodeRequest({
                codeId: codeId,
                codeNameKr: response.codeNameKr,
                startDate: response.startDate.split('T')[0],
                endDate: response.endDate.split('T')[0],
                activeFlag: response.activeFlag,
            });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchMainCateData = async (techCateCodeId: number) => {
        let reqDTO: GetMainCatesRequestDTO = {
            techCateCodeId: techCateCodeId,
        };

        try {
            const response = await postGetMainCates(reqDTO, pageMainCate - 1, pageSizeMainCate);
            setMainCateList(response.content);
            setTotalRecordsMainCate(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchMainCateDetailData = async (codeId: number) => {
        let reqDTO: GetTechCateDetailRequestDTO = {
            codeId: codeId,
        };

        try {
            const response = await postGetMainCate(reqDTO);
            setSelectedCodeDetailMainCate(response);
            setUpdateCodeRequestMainCate({
                codeId: response.codeId,
                codeNameKr: response.codeNameKr,
                activeFlag: response.activeFlag,
            });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSubCateData = async (mainCateCodeId: number) => {
        let reqDTO: GetSubCatesRequestDTO = {
            mainCateCodeId: mainCateCodeId,
        };

        try {
            const response = await postGetSubCates(reqDTO, pageSubCate - 1, pageSizeSubCate);
            setSubCateList(response.content);
            setTotalRecordsSubCate(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSubCateDetailData = async (codeId: number) => {
        let reqDTO: GetSubCatesRequestDTO = {
            codeId: codeId,
        };

        try {
            const response = await postGetSubCate(reqDTO);
            setSelectedCodeDetailSubCate(response);
            setUpdateCodeRequestSubCate({
                codeId: response.codeId,
                codeNameKr: response.codeNameKr,
                activeFlag: response.activeFlag,
            });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const UpdateTechCateData = async () => {
        let reqDTO: UpdateTechCateDetailRequestDTO = updateCodeRequest;

        try {
            const response = await postUpdateTechCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const UpdateMainCateDisplayOrderData = async (codeId: number, direction: string) => {
        let reqDTO: UpdateMainCateDisplayOrderRequestDTO = {
            codeId: codeId,
            direction: direction,
        };

        try {
            const response = await postUpdateMainCateDisplayOrder(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const UpdateMainCateData = async () => {
        let reqDTO: UpdateMainCateRequestDTO = updateCodeRequestMainCate;

        try {
            const response = await postUpdateMainCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const UpdateSubCateData = async () => {
        let reqDTO: UpdateSubCateRequestDTO = updateCodeRequestSubCate;

        try {
            const response = await postUpdateSubCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const CreateTechCateData = async () => {
        let reqDTO: CreateTechCateDetailRequestDTO = createCodeRequest;

        try {
            const response = await postCreateTechCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const CreateMainCateData = async () => {
        let reqDTO: CreateMainCateRequestDTO = createCodeRequestMainCate;

        try {
            const response = await postCreateMainCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const CreateSubCateData = async () => {
        let reqDTO: CreateSubCateRequestDTO = createCodeRequestSubCate;

        try {
            const response = await postCreateSubCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleTechCatesSearch = () => {
        setPage(1);
        fetchTechCatesData();
    };

    const handleTechCatesSearchCopy = () => {
        setPageCopy(1);
        fetchTechCatesDataCopy();
    };

    const handleClickDetail = (rowData: TechCates) => {
        setSelectedCode(rowData);
        fetchTechCateDetailData(rowData.codeId);
        setIsEdit(true);
        setModal(true);
    };

    const handleCloseDetail = () => {
        setModal(false);
        setSelectedCode(null);
        setSelectedCodeDetail(null);
        setUpdateCodeRequest(null);
        // setIsEdit(false);
    };

    const handleUpdateTechCate = async () => {
        await UpdateTechCateData();
        await fetchTechCatesData();
        handleCloseDetail();
    };

    const handleClickCreate = () => {
        setIsEdit(false);
        setCreateCodeRequest({
            codeNameKr: '',
            startDate: '',
            endDate: '',
            activeFlag: '',
            copyTechCateId: null,
        });
        fetchTechCatesDataCopy();
        setModal(true);
    };

    const handleCloseCreate = () => {
        setModal(false);
        setIsEdit(false);
        setUpdateCodeRequest(null);
        setTechCatesSearchCopy('');
        setTechCatesListCopy([]);
    };

    const handleCreateTechCate = async () => {
        await CreateTechCateData();
        await fetchTechCatesData();
        handleCloseCreate();
    };

    const handleClickCodeCateManage = (rowData: TechCates) => {
        setSelectedCode(rowData);
        fetchMainCateData(rowData.codeId);
        setModal1(true);
    };

    const handleCloseCodeCateManage = () => {
        setModal1(false);
        setSelectedCode(null);
    };

    const handleChangeOrder = async (rowData: MainCates, direction: string) => {
        await UpdateMainCateDisplayOrderData(rowData.codeId, direction);
        await fetchMainCateData(rowData.techCateCodeId);
    };

    const handleClickMainCateDetail = (rowData: MainCates) => {
        setSelectedCodeMainCate(rowData);
        fetchMainCateDetailData(rowData.codeId);
        setIsEdit(true);
        setPopup(true);
    };

    const handleCloseMainCateDetail = () => {
        setPopup(false);
        // setIsEdit(false);
        setSelectedCodeMainCate(null);
        setSelectedCodeDetailMainCate(null);
        setUpdateCodeRequestMainCate(null);
    };

    const handleUpdateMainCate = async () => {
        await UpdateMainCateData();
        await fetchMainCateData(selectedCode?.codeId);
        handleCloseMainCateDetail();
    };

    const handleClickCreateMainCate = () => {
        setIsEdit(false);
        setCreateCodeRequestMainCate({
            techCateCodeId: selectedCode?.codeId,
            codeNameKr: '',
            activeFlag: '',
        });
        setPopup(true);
    };

    const handleCloseCreateMainCate = () => {
        // setIsEdit(false);
        setPopup(false);
        setCreateCodeRequestMainCate(null);
    };

    const handleClickMainCateManage = (rowData: MainCates) => {
        setSelectedCodeMainCate(rowData);
        fetchSubCateData(rowData.codeId);
        setModal2(true);
    };

    const handleCloseMainCateManage = () => {
        setModal2(false);
        setSelectedCodeMainCate(null);
        setSubCateList([]);
    };

    const handleCreateMainCate = async () => {
        await CreateMainCateData();
        await fetchMainCateData(selectedCode?.codeId);
        handleCloseCreateMainCate();
    };

    const handleChangeOrderSubCate = async (rowData: SubCates, direction: string) => {
        await UpdateMainCateDisplayOrderData(rowData.codeId, direction);
        await fetchSubCateData(rowData.mainCateCodeId);
    };

    const handleClickSubCateDetail = (rowData: SubCates) => {
        setSelectedCodeSubCate(rowData);
        fetchSubCateDetailData(rowData.codeId);
        setIsEdit(true);
        setPopup1(true);
    };

    const handleCloseSubCateDetail = () => {
        setPopup1(false);
        // setIsEdit(false);
        setSelectedCodeSubCate(null);
        setSelectedCodeDetailSubCate(null);
        setUpdateCodeRequestSubCate(null);
    };

    const handleUpdateSubCate = async () => {
        await UpdateSubCateData();
        await fetchSubCateData(selectedCodeMainCate?.codeId);
        handleCloseSubCateDetail();
    };

    const handleClickCreateSubCate = () => {
        setIsEdit(false);
        setCreateCodeRequestSubCate({
            mainCateCodeId: selectedCodeMainCate?.codeId,
            codeNameKr: '',
            activeFlag: '',
        });
        setPopup(true);
    };

    const handleCloseCreateSubCate = () => {
        // setIsEdit(false);
        setPopup1(false);
        setCreateCodeRequestSubCate(null);
    };

    const handleCreateSubCate = async () => {
        await CreateSubCateData();
        await fetchSubCateData(selectedCodeMainCate?.codeId);
        handleCloseCreateSubCate();
    };

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchTechCatesData();
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    useEffect(() => {
        fetchTechCatesData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        fetchTechCatesData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        fetchTechCatesDataCopy();
    }, [pageCopy]);

    useEffect(() => {
        setPageCopy(1);
    }, [pageSizeCopy]);

    useEffect(() => {
        if (selectedCode) {
            fetchMainCateData(selectedCode?.codeId);
        }
    }, [pageMainCate]);

    useEffect(() => {
        setPageMainCate(1);
    }, [pageSizeMainCate]);

    useEffect(() => {
        if (selectedCodeMainCate) {
            fetchSubCateData(selectedCodeMainCate?.codeId);
        }
    }, [pageSubCate]);

    useEffect(() => {
        setPageSubCate(1);
    }, [pageSizeSubCate]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                            />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">기술분류명</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="기술분류명 검색어 입력"
                                    />
                                </div>

                                <div className="mt-4 flex justify-end gap-2">
                                    <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleSearch}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={techCatesList}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'codeNameKr',
                                title: '기술분류명',
                                width: 200,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickDetail(row)}>
                                        {row.codeNameKr as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'startDate',
                                title: '시작일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div className="text-center">{row.startDate.split('T')[0]}</div>,
                            },
                            {
                                accessor: 'endDate',
                                title: '종료일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div className="text-center">{row.endDate.split('T')[0]}</div>,
                            },
                            {
                                accessor: 'activeFlag',
                                title: '표출여부',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'manager',
                                title: '관리(대분류)',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickCodeCateManage(row)}>
                                        {'관리' as ReactNode}
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        totalRecords={totalRecords}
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
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => handleClickCreate()}>
                            신규 등록
                        </button>
                    </div>
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal}
                        onClose={() => {
                            if (isEdit) {
                                handleCloseDetail();
                            } else {
                                handleCloseCreate();
                            }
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (isEdit) {
                                                        handleCloseDetail();
                                                    } else {
                                                        handleCloseCreate();
                                                    }
                                                }}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <>
                                            <div className="p-5 sm:p-8">
                                                <h1 className="py-6 text-center text-2xl font-bold">기술분류 관리</h1>
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                            기술분류명
                                                        </label>
                                                        <input
                                                            id="policyName"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="기술분류명"
                                                            value={isEdit ? `${updateCodeRequest?.codeNameKr}` : `${createCodeRequest?.codeNameKr}`}
                                                            onChange={
                                                                isEdit
                                                                    ? (e) =>
                                                                          setUpdateCodeRequest({
                                                                              ...updateCodeRequest,
                                                                              codeNameKr: e.target.value,
                                                                          })
                                                                    : (e) =>
                                                                          setCreateCodeRequest({
                                                                              ...createCodeRequest,
                                                                              codeNameKr: e.target.value,
                                                                          })
                                                            }
                                                        />
                                                    </div>

                                                    <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                            생성일
                                                        </label>
                                                        <div className="flex gap-2">
                                                            <Flatpickr
                                                                value={isEdit ? updateCodeRequest?.startDate : createCodeRequest?.startDate}
                                                                options={{
                                                                    dateFormat: 'Y-m-d',
                                                                    position: isRtl ? 'auto right' : 'auto left',
                                                                    defaultDate: new Date(),
                                                                    locale: Korean,
                                                                    disableMobile: true,
                                                                    onReady: function (selectedDates, dateStr, instance) {
                                                                        instance.monthElements.forEach((month) => {
                                                                            month.style.order = '2';
                                                                        });
                                                                        instance.yearElements.forEach((year) => {
                                                                            year.style.order = '1';
                                                                        });
                                                                    },
                                                                }}
                                                                className="form-input w-40"
                                                                onChange={
                                                                    isEdit
                                                                        ? (date) =>
                                                                              setUpdateCodeRequest({
                                                                                  ...updateCodeRequest,
                                                                                  startDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                              })
                                                                        : (date) =>
                                                                              setCreateCodeRequest({
                                                                                  ...createCodeRequest,
                                                                                  startDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                              })
                                                                }
                                                                placeholder="시작일"
                                                            />
                                                            <Flatpickr
                                                                value={isEdit ? updateCodeRequest?.endDate : createCodeRequest?.endDate}
                                                                options={{
                                                                    dateFormat: 'Y-m-d',
                                                                    position: isRtl ? 'auto right' : 'auto left',
                                                                    defaultDate: new Date(),
                                                                    locale: Korean,
                                                                    disableMobile: true,
                                                                    onReady: function (selectedDates, dateStr, instance) {
                                                                        instance.monthElements.forEach((month) => {
                                                                            month.style.order = '2';
                                                                        });
                                                                        instance.yearElements.forEach((year) => {
                                                                            year.style.order = '1';
                                                                        });
                                                                    },
                                                                }}
                                                                className="form-input w-40"
                                                                onChange={
                                                                    isEdit
                                                                        ? (date) =>
                                                                              setUpdateCodeRequest({
                                                                                  ...updateCodeRequest,
                                                                                  endDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                              })
                                                                        : (date) =>
                                                                              setCreateCodeRequest({
                                                                                  ...createCodeRequest,
                                                                                  endDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                              })
                                                                }
                                                                placeholder="종료일"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                            표출여부
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="type"
                                                                    value="Y"
                                                                    checked={isEdit ? updateCodeRequest?.activeFlag === 'Y' : createCodeRequest?.activeFlag === 'Y'}
                                                                    onChange={
                                                                        isEdit
                                                                            ? (e) =>
                                                                                  setUpdateCodeRequest({
                                                                                      ...updateCodeRequest,
                                                                                      activeFlag: e.target.value,
                                                                                  })
                                                                            : (e) =>
                                                                                  setCreateCodeRequest({
                                                                                      ...createCodeRequest,
                                                                                      activeFlag: e.target.value,
                                                                                  })
                                                                    }
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="type"
                                                                    value="N"
                                                                    checked={isEdit ? updateCodeRequest?.activeFlag === 'N' : createCodeRequest?.activeFlag === 'N'}
                                                                    onChange={
                                                                        isEdit
                                                                            ? (e) =>
                                                                                  setUpdateCodeRequest({
                                                                                      ...updateCodeRequest,
                                                                                      activeFlag: e.target.value,
                                                                                  })
                                                                            : (e) =>
                                                                                  setCreateCodeRequest({
                                                                                      ...createCodeRequest,
                                                                                      activeFlag: e.target.value,
                                                                                  })
                                                                    }
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                                    {!isEdit && (
                                                        <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                                기존데이터 복사
                                                            </label>
                                                            <div className="flex w-full flex-wrap gap-2">
                                                                <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                                                                    <select
                                                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                                                        value={techCatesSearchTypeCopy}
                                                                        onChange={(e) => setTechCatesSearchTypeCopy(e.target.value)}
                                                                    >
                                                                        {cols.map((col, i) => (
                                                                            <option key={i} value={col.accessor}>
                                                                                {col.title}
                                                                            </option>
                                                                        ))}
                                                                    </select>
                                                                    <input
                                                                        type="text"
                                                                        className="form-input rounded-md"
                                                                        placeholder="검색어 입력"
                                                                        value={techCatesSearchCopy}
                                                                        onChange={(e) => setTechCatesSearchCopy(e.target.value)}
                                                                        onKeyDown={(e) => {
                                                                            if (e.key === 'Enter') {
                                                                                handleTechCatesSearchCopy();
                                                                            }
                                                                        }}
                                                                    />

                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-outline-primary text-nowrap rounded-md bg-blue-500 text-white"
                                                                        onClick={() => {
                                                                            handleTechCatesSearchCopy();
                                                                        }}
                                                                    >
                                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                                        </svg>
                                                                        검색
                                                                    </button>
                                                                </div>
                                                                <div className="datatables w-full">
                                                                    <DataTable
                                                                        className="table-hover whitespace-nowrap"
                                                                        records={techCatesListCopy}
                                                                        noRecordsText="등록된 데이터가 없습니다."
                                                                        columns={[
                                                                            {
                                                                                accessor: 'rowNum',
                                                                                title: '순번',
                                                                                width: 50,
                                                                                textAlign: 'center',
                                                                            },
                                                                            {
                                                                                accessor: 'codeNameKr',
                                                                                title: '기술분류명',
                                                                                width: 150,
                                                                                textAlign: 'center',
                                                                            },
                                                                            {
                                                                                accessor: 'startDate',
                                                                                title: '시작일',
                                                                                width: 75,
                                                                                textAlign: 'center',
                                                                                render: (row) => <div className="text-center">{new Date(row.startDate).toISOString().split('T')[0]}</div>,
                                                                            },
                                                                            {
                                                                                accessor: 'endDate',
                                                                                title: '종료일',
                                                                                width: 75,
                                                                                textAlign: 'center',
                                                                                render: (row) => <div className="text-center">{new Date(row.endDate).toISOString().split('T')[0]}</div>,
                                                                            },
                                                                            {
                                                                                accessor: 'activeFlag',
                                                                                title: '복사 적용',
                                                                                width: 50,
                                                                                textAlign: 'center',
                                                                                render: (row) => (
                                                                                    <div className="text-center">
                                                                                        <input
                                                                                            type="radio"
                                                                                            checked={createCodeRequest?.copyTechCateId === row.codeId}
                                                                                            onChange={() =>
                                                                                                setCreateCodeRequest({
                                                                                                    ...createCodeRequest,
                                                                                                    copyTechCateId: createCodeRequest?.copyTechCateId === row.codeId ? 0 : row.codeId,
                                                                                                })
                                                                                            }
                                                                                        />
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                        ]}
                                                                        highlightOnHover
                                                                        totalRecords={totalRecordsCopy}
                                                                        recordsPerPage={pageSizeCopy}
                                                                        page={pageCopy}
                                                                        onPageChange={(p) => setPageCopy(p)}
                                                                        onRecordsPerPageChange={setPageSizeCopy}
                                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                                        sortStatus={sortStatus}
                                                                        onSortStatusChange={setSortStatus}
                                                                        minHeight={200}
                                                                        withTableBorder={true}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {isEdit ? (
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleUpdateTechCate()}>
                                                                수정
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCreateTechCate()}>
                                                                등록
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseCreate()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    )}
                                                </form>
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => handleCloseCodeCateManage()}>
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
                                    <Dialog.Panel as="div" className="panel  w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseCodeCateManage()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <>
                                            <div className="panel mt-6">
                                                <h1 className="py-6 text-center text-2xl font-bold">기술분류 관리</h1>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                        기술분류명
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="게시기간 표출" readOnly={true} value={`${selectedCode?.codeNameKr}`} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                        게시기간
                                                    </label>
                                                    <input
                                                        id="programCode"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="게시기간 표출"
                                                        readOnly={true}
                                                        value={`${selectedCode?.startDate.split('T')[0]} ~ ${selectedCode?.endDate.split('T')[0]}`}
                                                    />
                                                </div>
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={mainCateList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'displayOrder',
                                                                title: '순번',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'codeNameKr',
                                                                title: '대분류명',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickMainCateDetail(row)}>
                                                                        {row.codeNameKr as ReactNode}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'activeFlag',
                                                                title: '표출여부',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'management',
                                                                title: '관리(중분류)',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickMainCateManage(row)}>
                                                                        {'관리' as ReactNode}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'changeOrder',
                                                                title: '순번지정',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex w-full items-center justify-center gap-2 ltr:ml-auto rtl:mr-auto">
                                                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrder(row, 'up')}>
                                                                            {'↓' as ReactNode}
                                                                        </div>
                                                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrder(row, 'down')}>
                                                                            {'↑' as ReactNode}
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsMainCate}
                                                        recordsPerPage={pageSizeMainCate}
                                                        page={pageMainCate}
                                                        onPageChange={(p) => setPageMainCate(p)}
                                                        onRecordsPerPageChange={setPageSizeMainCate}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        sortStatus={sortStatus}
                                                        onSortStatusChange={setSortStatus}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                                <div className="mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleClickCreateMainCate()}>
                                                        등록
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => handleCloseCodeCateManage()}>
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
                    <Dialog as="div" open={modal2} onClose={() => handleCloseMainCateManage()}>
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
                                    <Dialog.Panel as="div" className="panel  w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseMainCateManage()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                    대분류명
                                                </label>
                                                <input id="programCode" type="text" className="form-input" placeholder="대분류명" readOnly={true} value={`${selectedCodeMainCate?.codeNameKr}`} />
                                            </div>

                                            <div className="panel mt-6">
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={subCateList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'displayOrder',
                                                                title: '순번',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'codeNameKr',
                                                                title: '중분류명',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickSubCateDetail(row)}>
                                                                        {row.codeNameKr as ReactNode}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'activeFlag',
                                                                title: '표출여부',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'changeOrder',
                                                                title: '순번지정',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex w-full items-center justify-center gap-2 ltr:ml-auto rtl:mr-auto">
                                                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrderSubCate(row, 'up')}>
                                                                            {'↓' as ReactNode}
                                                                        </div>
                                                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrderSubCate(row, 'down')}>
                                                                            {'↑' as ReactNode}
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsSubCate}
                                                        recordsPerPage={pageSizeSubCate}
                                                        page={pageSubCate}
                                                        onPageChange={(p) => setPageSubCate(p)}
                                                        onRecordsPerPageChange={setPageSizeSubCate}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        sortStatus={sortStatus}
                                                        onSortStatusChange={setSortStatus}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                                <div className="mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleClickCreateSubCate()}>
                                                        등록
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap  text-white"
                                                        onClick={() => {
                                                            handleCloseMainCateManage();
                                                        }}
                                                    >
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
                <Transition appear show={popup} as={Fragment}>
                    <Dialog as="div" open={popup} onClose={() => handleCloseMainCateDetail()}>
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
                                    <Dialog.Panel as="div" className="panel  w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseMainCateDetail()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <>
                                            <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                    대분류명
                                                </label>
                                                <input
                                                    id="mainCateName"
                                                    type="text"
                                                    className="form-input"
                                                    placeholder="대분류명"
                                                    value={isEdit ? `${updateCodeRequestMainCate?.codeNameKr}` : `${createCodeRequestMainCate?.codeNameKr}`}
                                                    onChange={
                                                        isEdit
                                                            ? (e) =>
                                                                  setUpdateCodeRequestMainCate({
                                                                      ...updateCodeRequestMainCate,
                                                                      codeNameKr: e.target.value,
                                                                  })
                                                            : (e) =>
                                                                  setCreateCodeRequestMainCate({
                                                                      ...createCodeRequestMainCate,
                                                                      codeNameKr: e.target.value,
                                                                  })
                                                    }
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                    표출여부
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="Y"
                                                            checked={isEdit ? updateCodeRequestMainCate?.activeFlag === 'Y' : createCodeRequestMainCate?.activeFlag === 'Y'}
                                                            onChange={
                                                                isEdit
                                                                    ? (e) =>
                                                                          setUpdateCodeRequestMainCate({
                                                                              ...updateCodeRequestMainCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                                    : (e) =>
                                                                          setCreateCodeRequestMainCate({
                                                                              ...createCodeRequestMainCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                            }
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                    </label>
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="N"
                                                            checked={isEdit ? updateCodeRequestMainCate?.activeFlag === 'N' : createCodeRequestMainCate?.activeFlag === 'N'}
                                                            onChange={
                                                                isEdit
                                                                    ? (e) =>
                                                                          setUpdateCodeRequestMainCate({
                                                                              ...updateCodeRequestMainCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                                    : (e) =>
                                                                          setCreateCodeRequestMainCate({
                                                                              ...createCodeRequestMainCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                            }
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                    </label>
                                                </div>
                                            </div>
                                            {isEdit ? (
                                                <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleUpdateMainCate()}>
                                                        수정
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCloseMainCateDetail()}>
                                                        목록
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCreateMainCate()}>
                                                        등록
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCloseCreateMainCate()}>
                                                        목록
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={popup1} as={Fragment}>
                    <Dialog as="div" open={popup1} onClose={() => setPopup1(false)}>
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
                                    <Dialog.Panel as="div" className="panel  w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setPopup1(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <>
                                            <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                    중분류명
                                                </label>
                                                <input
                                                    id="mainCateName"
                                                    type="text"
                                                    className="form-input"
                                                    placeholder="중분류명"
                                                    value={isEdit ? `${updateCodeRequestSubCate?.codeNameKr}` : `${createCodeRequestSubCate?.codeNameKr}`}
                                                    onChange={
                                                        isEdit
                                                            ? (e) =>
                                                                  setUpdateCodeRequestSubCate({
                                                                      ...updateCodeRequestSubCate,
                                                                      codeNameKr: e.target.value,
                                                                  })
                                                            : (e) =>
                                                                  setCreateCodeRequestSubCate({
                                                                      ...createCodeRequestSubCate,
                                                                      codeNameKr: e.target.value,
                                                                  })
                                                    }
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                    표출여부
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="Y"
                                                            checked={isEdit ? updateCodeRequestSubCate?.activeFlag === 'Y' : createCodeRequestSubCate?.activeFlag === 'Y'}
                                                            onChange={
                                                                isEdit
                                                                    ? (e) =>
                                                                          setUpdateCodeRequestSubCate({
                                                                              ...updateCodeRequestSubCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                                    : (e) =>
                                                                          setCreateCodeRequestSubCate({
                                                                              ...createCodeRequestSubCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                            }
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                    </label>
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="N"
                                                            checked={isEdit ? updateCodeRequestSubCate?.activeFlag === 'N' : createCodeRequestSubCate?.activeFlag === 'N'}
                                                            onChange={
                                                                isEdit
                                                                    ? (e) =>
                                                                          setUpdateCodeRequestSubCate({
                                                                              ...updateCodeRequestSubCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                                    : (e) =>
                                                                          setCreateCodeRequestSubCate({
                                                                              ...createCodeRequestSubCate,
                                                                              activeFlag: e.target.value,
                                                                          })
                                                            }
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                    </label>
                                                </div>
                                            </div>
                                            {isEdit ? (
                                                <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleUpdateSubCate()}>
                                                        수정
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCloseSubCateDetail()}>
                                                        목록
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCreateSubCate()}>
                                                        등록
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCloseCreateSubCate()}>
                                                        목록
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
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
    );
};

export default TechnologyClassifyManagerListTable;
