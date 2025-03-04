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
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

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
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter
                        label="기술분류명"
                        value={filters.keyword}
                        onChange={(value) => setFilters({ ...filters, keyword: value })}
                        placeholder="기술분류명 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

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
                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleClickCreate()}>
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
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                if (isEdit) {
                                                    handleCloseDetail();
                                                } else {
                                                    handleCloseCreate();
                                                }
                                            }}
                                        />
                                        <ModalTitle title={isEdit ? '기술분류 수정' : '기술분류 등록'} />
                                        {/* <div className="flex justify-end">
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
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                {/* <h1 className="mb-4 text-center text-2xl font-bold">기술분류 관리</h1> */}
                                                <form>
                                                    <FormField.Input
                                                        label="자문장소"
                                                        id="policyName"
                                                        value={isEdit ? updateCodeRequest?.codeNameKr ?? '' : createCodeRequest?.codeNameKr ?? ''}
                                                        onChange={(e) => {
                                                            if (isEdit) {
                                                                if (updateCodeRequest) {
                                                                    setUpdateCodeRequest({
                                                                        ...updateCodeRequest,
                                                                        codeNameKr: e.target.value,
                                                                    });
                                                                }
                                                            } else {
                                                                if (createCodeRequest) {
                                                                    setCreateCodeRequest({
                                                                        ...createCodeRequest,
                                                                        codeNameKr: e.target.value,
                                                                    });
                                                                }
                                                            }
                                                        }}
                                                        required
                                                        maxLength={100}
                                                    />

                                                    <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                        <label htmlFor="date" className="w-[6.25rem] shrink-0">
                                                            생성일
                                                        </label>
                                                        <div className="flex gap-2">
                                                            <Flatpickr
                                                                value={isEdit ? updateCodeRequest?.startDate ?? '' : createCodeRequest?.startDate ?? ''}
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
                                                                className="form-input"
                                                                onChange={(date) => {
                                                                    const formattedDate = new Date((date[0] ?? new Date()).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

                                                                    if (isEdit) {
                                                                        if (updateCodeRequest) {
                                                                            setUpdateCodeRequest({
                                                                                ...updateCodeRequest,
                                                                                startDate: formattedDate,
                                                                            });
                                                                        }
                                                                    } else {
                                                                        if (createCodeRequest) {
                                                                            setCreateCodeRequest({
                                                                                ...createCodeRequest,
                                                                                startDate: formattedDate,
                                                                            });
                                                                        }
                                                                    }
                                                                }}
                                                                placeholder="시작일"
                                                            />

                                                            <Flatpickr
                                                                value={isEdit ? updateCodeRequest?.endDate ?? '' : createCodeRequest?.endDate ?? ''}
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
                                                                className="form-input"
                                                                onChange={(date) => {
                                                                    const formattedDate = new Date((date[0] ?? new Date()).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

                                                                    if (isEdit) {
                                                                        if (updateCodeRequest) {
                                                                            setUpdateCodeRequest({
                                                                                ...updateCodeRequest,
                                                                                endDate: formattedDate,
                                                                            });
                                                                        }
                                                                    } else {
                                                                        if (createCodeRequest) {
                                                                            setCreateCodeRequest({
                                                                                ...createCodeRequest,
                                                                                endDate: formattedDate,
                                                                            });
                                                                        }
                                                                    }
                                                                }}
                                                                placeholder="종료일"
                                                            />
                                                        </div>
                                                    </div>
                                                    <FormField.Radio
                                                        label="표출여부"
                                                        name="activeFlag"
                                                        options={[
                                                            { label: '사용', value: 'Y' },
                                                            { label: '미사용', value: 'N' },
                                                        ]}
                                                        value={updateCodeRequestMainCate?.activeFlag as 'Y' | 'N'}
                                                        onChange={(value) => {
                                                            if (isEdit) {
                                                                setUpdateCodeRequestMainCate((prev) => ({
                                                                    ...prev!,
                                                                    activeFlag: value,
                                                                }));
                                                            } else {
                                                                setUpdateCodeRequestMainCate((prev) => ({
                                                                    ...prev!,
                                                                    activeFlag: value,
                                                                }));
                                                            }
                                                        }}
                                                    />
                                                    {!isEdit && (
                                                        <div className="mb-4 gap-4 sm:flex">
                                                            <label htmlFor="active" className="w-[6.25rem] shrink-0">
                                                                기존데이터 복사
                                                            </label>
                                                            <div className="flex w-full flex-wrap gap-4">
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
                                                                        className="tta-btn tta-btn--md tta-btn-primary !w-32 text-nowrap"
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
                                                                                title: '번호',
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
                                                                                            className="h-4 w-4 cursor-pointer"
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
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleUpdateTechCate()}>
                                                                수정
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleCreateTechCate()}>
                                                                등록
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseCreate()}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseCodeCateManage} />
                                        <ModalTitle title="기술분류 관리" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseCodeCateManage()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                {/* <h1 className="mb-4 text-center text-2xl font-bold">기술분류 관리</h1> */}
                                                <FormField.Input label="기술분류명" id="place" value={selectedCode?.codeNameKr} maxLength={100} placeholder="게시기간 표출" disabled />
                                                <FormField.Input
                                                    label="게시기간"
                                                    id="programCode"
                                                    value={`${selectedCode?.startDate.split('T')[0]} ~ ${selectedCode?.endDate.split('T')[0]}`}
                                                    maxLength={100}
                                                    placeholder="게시기간 표출"
                                                    disabled
                                                />
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={mainCateList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'displayOrder',
                                                                title: '번호',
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
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary text-nowrap" onClick={() => handleClickCreateMainCate()}>
                                                        등록
                                                    </button>
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseCodeCateManage()}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseMainCateManage} />
                                        <ModalTitle title="중분류 관리" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseMainCateManage()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                <FormField.Input label="대분류명" id="place" value={`${selectedCodeMainCate?.codeNameKr}`} maxLength={100} placeholder="대분류명" disabled />

                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={subCateList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'displayOrder',
                                                                title: '번호',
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
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleClickCreateSubCate()}>
                                                        등록
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="tta-btn tta-btn--md tta-btn-tertiary"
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                if (isEdit) {
                                                    handleCloseMainCateDetail();
                                                } else {
                                                    handleCloseCreateMainCate();
                                                }
                                            }}
                                        />
                                        <ModalTitle title={isEdit ? '대분류명 수정' : '대분류명 등록'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseMainCateDetail()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                <FormField.Input
                                                    label="대분류명"
                                                    id="mainCateName"
                                                    value={isEdit ? updateCodeRequestMainCate?.codeNameKr ?? '' : createCodeRequestMainCate?.codeNameKr ?? ''}
                                                    onChange={(e) => {
                                                        if (isEdit) {
                                                            if (updateCodeRequestMainCate) {
                                                                setUpdateCodeRequestMainCate({
                                                                    ...updateCodeRequestMainCate,
                                                                    codeNameKr: e.target.value,
                                                                });
                                                            }
                                                        } else {
                                                            if (createCodeRequestMainCate) {
                                                                setCreateCodeRequestMainCate({
                                                                    ...createCodeRequestMainCate,
                                                                    codeNameKr: e.target.value,
                                                                });
                                                            }
                                                        }
                                                    }}
                                                    required
                                                    maxLength={100}
                                                    placeholder="대분류명"
                                                />

                                                <FormField.Radio
                                                    label="표출여부"
                                                    name="activeFlag"
                                                    options={[
                                                        { label: '사용', value: 'Y' },
                                                        { label: '미사용', value: 'N' },
                                                    ]}
                                                    value={updateCodeRequestMainCate?.activeFlag as 'Y' | 'N'}
                                                    onChange={(value) => {
                                                        if (isEdit) {
                                                            setUpdateCodeRequestMainCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        } else {
                                                            setUpdateCodeRequestMainCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        }
                                                    }}
                                                />

                                                {isEdit ? (
                                                    <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleUpdateMainCate()}>
                                                            수정
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseMainCateDetail()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleCreateMainCate()}>
                                                            등록
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseCreateMainCate()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={() => setPopup1(false)} />
                                        <ModalTitle title={isEdit ? '중분류명 수정' : '중분류명 등록'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setPopup1(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                <FormField.Input
                                                    label="중분류명"
                                                    id="mainCateName"
                                                    value={isEdit ? updateCodeRequestSubCate?.codeNameKr ?? '' : createCodeRequestSubCate?.codeNameKr ?? ''}
                                                    onChange={(e) => {
                                                        if (isEdit) {
                                                            if (updateCodeRequestSubCate) {
                                                                setUpdateCodeRequestSubCate({
                                                                    ...updateCodeRequestSubCate,
                                                                    codeNameKr: e.target.value,
                                                                });
                                                            }
                                                        } else {
                                                            if (createCodeRequestSubCate) {
                                                                setCreateCodeRequestSubCate({
                                                                    ...createCodeRequestSubCate,
                                                                    codeNameKr: e.target.value,
                                                                });
                                                            }
                                                        }
                                                    }}
                                                    required
                                                    maxLength={100}
                                                />

                                                <FormField.Radio
                                                    label="표출여부"
                                                    name="activeFlag"
                                                    options={[
                                                        { label: '사용', value: 'Y' },
                                                        { label: '미사용', value: 'N' },
                                                    ]}
                                                    value={updateCodeRequestSubCate?.activeFlag as 'Y' | 'N'}
                                                    onChange={(value) => {
                                                        if (isEdit) {
                                                            setUpdateCodeRequestSubCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        } else {
                                                            setUpdateCodeRequestSubCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        }
                                                    }}
                                                />
                                                {isEdit ? (
                                                    <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleUpdateSubCate()}>
                                                            수정
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSubCateDetail()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleCreateSubCate()}>
                                                            등록
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseCreateSubCate()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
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
