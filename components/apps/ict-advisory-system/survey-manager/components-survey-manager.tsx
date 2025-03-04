'use client';

import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from 'flatpickr/dist/l10n/ko.js';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetSurveysResponse, Surveys, GetSurveyResponse, GetSurveyItemsResponse, SurveyItems, GetSurveyItemResponse } from '@/types/advisorySystem/types';
import {
    GetSurveysRequestDTO,
    GetSurveyRequestDTO,
    UpdateSurveyRequestDTO,
    CreateSurveyRequestDTO,
    GetSurveyItemsRequestDTO,
    SurveyItemRequestDTO,
    UpdateSurveyItemRequestDTO,
    CreateSurveyItemRequestDTO,
} from '@/types/advisorySystem/parameters';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

const respTypeList = {
    0: { respTypeNm: '드랍다운', respType: 0 },
    805: { respTypeNm: '선다형', respType: 805 },
    806: { respTypeNm: '입력형', respType: 806 },
};

const ServeyManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [surveysList, setSurveysList] = useState<GetSurveysResponse>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedSurveys, setSelectedSurveys] = useState<Surveys | null>(null);
    const [updateSurveyRequest, setUpdateSurveyRequest] = useState<UpdateSurveyRequestDTO | null>(null);
    const [createSurveyRequest, setCreateSurveyRequest] = useState<CreateSurveyRequestDTO | null>(null);

    const [pageCopy, setPageCopy] = useState(1);
    const PAGE_SIZES_COPY = [10, 20, 30, 50, 100];
    const [pageSizeCopy, setPageSizeCopy] = useState(PAGE_SIZES_COPY[0]);
    const [surveysListCopy, setSurveysListCopy] = useState<GetSurveysResponse>([]);
    const [totalRecordsCopy, setTotalRecordsCopy] = useState(0);

    const [pageItem, setPageItem] = useState(1);
    const PAGE_SIZES_ITEM = [10, 20, 30, 50, 100];
    const [pageSizeItem, setPageSizeItem] = useState(PAGE_SIZES_ITEM[0]);
    const [surveyItemsList, setSurveyItemsList] = useState<GetSurveyItemsResponse>([]);
    const [totalRecordsItem, setTotalRecordsItem] = useState(0);
    const [selectedSurveyItem, setSelectedSurveyItem] = useState<GetSurveyItemResponse | null>(null);
    const [updateSurveyItemRequest, setUpdateSurveyItemRequest] = useState<UpdateSurveyItemRequestDTO | null>(null);
    const [createSurveyItemRequest, setCreateSurveyItemRequest] = useState<CreateSurveyItemRequestDTO | null>(null);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'number',
        direction: 'asc',
    });

    const [modal, setModal] = useState(false); // 설문 수정/등록
    const [modal1, setModal1] = useState(false); // 설문 항목 관리
    const [popup, setPopup] = useState(false);

    const [isEdit, setIsEdit] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        keyword: '',
    });

    const defaultFilters = {
        keyword: '',
    };

    let fixedFilters = {
        keyword: '',
    };

    const {
        postGetSurveys,
        postGetSurvey,
        postUpdateSurvey,
        postCreateSurvey,
        postGetSurveyItems,
        postUpdateSurveyItemOrderUp,
        postUpdateSurveyItemOrderDown,
        postGetSurveyItem,
        postUpdateSurveyItem,
        postCreateSurveyItem,
    } = useApiAdvisorySystem();

    const cols = [{ accessor: 'title', title: '설문제목' }];

    const [surveySearch, setSurveySearch] = useState<string>('');
    const [surveySearchType, setSurveySearchType] = useState<string | null>(cols[0].accessor);

    const [surveySearchCopy, setSurveySearchCopy] = useState<string>('');
    const [surveySearchTypeCopy, setSurveySearchTypeCopy] = useState<string | null>(cols[0].accessor);

    const fetchSurveysData = async () => {
        let reqDTO: GetSurveysRequestDTO = {
            title: fixedFilters.keyword || '',
        };

        try {
            const response = await postGetSurveys(reqDTO, page - 1, pageSize);
            setSurveysList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSurveysDataCopy = async (searchType = surveySearchTypeCopy, keyword = surveySearchCopy) => {
        let reqDTO: GetSurveysRequestDTO = {
            title: '',
        };

        if (keyword === null) {
            setSurveySearchTypeCopy(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetSurveys(reqDTO, pageCopy - 1, pageSizeCopy);
            setSurveysListCopy(response.content);
            setTotalRecordsCopy(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSurveyDetail = async (surveyId: number) => {
        let reqDTO: GetSurveyRequestDTO = {
            surveyId: surveyId,
        };

        try {
            const response = await postGetSurvey(reqDTO);
            setSelectedSurveys(response);
            setUpdateSurveyRequest(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSurveyItems = async (surveyId: number) => {
        let reqDTO: GetSurveyItemsRequestDTO = {
            surveyId: surveyId,
        };

        try {
            const response = await postGetSurveyItems(reqDTO);
            setSurveyItemsList(response.content);
            setTotalRecordsItem(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSurveyItemDetail = async (surveyItemId: number) => {
        let reqDTO: SurveyItemRequestDTO = {
            surveyItemId: surveyItemId,
        };

        try {
            const response = await postGetSurveyItem(reqDTO);
            setSelectedSurveyItem(response);
            setUpdateSurveyItemRequest(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateSurvey = async () => {
        let reqDTO: UpdateSurveyRequestDTO = updateSurveyRequest;

        try {
            const response = await postUpdateSurvey(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateSurveyItemOrderUp = async (surveyItemId: number) => {
        let reqDTO: SurveyItemRequestDTO = {
            surveyItemId: surveyItemId,
        };

        try {
            const response = await postUpdateSurveyItemOrderUp(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateSurveyItemOrderDown = async (surveyItemId: number) => {
        let reqDTO: SurveyItemRequestDTO = {
            surveyItemId: surveyItemId,
        };

        try {
            const response = await postUpdateSurveyItemOrderDown(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateSurveyItem = async () => {
        let reqDTO: UpdateSurveyItemRequestDTO = updateSurveyItemRequest;

        try {
            const response = await postUpdateSurveyItem(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const createSurvey = async () => {
        let reqDTO: CreateSurveyRequestDTO = createSurveyRequest;

        try {
            const response = await postCreateSurvey(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const createSurveyItem = async () => {
        let reqDTO: CreateSurveyItemRequestDTO = createSurveyItemRequest;

        try {
            const response = await postCreateSurveyItem(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchSurveysData();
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

    const handleClickSurveyDetail = (row: Surveys) => {
        setSelectedSurveys(row);
        fetchSurveyDetail(row.surveyId);
        setIsEdit(true);
        setModal(true);
    };

    const handleCloseSurveyDetail = () => {
        setModal(false);
        setSelectedSurveys(null);
        setUpdateSurveyRequest(null);
    };

    const handleUpdateSurvey = async () => {
        await updateSurvey();
        await fetchSurveysData();
        handleCloseSurveyDetail();
    };

    const handleClickCreateSurvey = async () => {
        await fetchSurveysDataCopy();
        setIsEdit(false);
        setCreateSurveyRequest({
            title: '',
            postingStartDate: '',
            postingEndDate: '',
            activeFlag: '',
            copiedSurveyId: null,
        });
        setModal(true);
    };

    const handleCreateSurvey = async () => {
        await createSurvey();
        await fetchSurveysData();
        handleCloseSurveyDetail();
    };

    const handleCloseCreateSurvey = () => {
        setModal(false);
        setCreateSurveyRequest(null);
    };

    const handleClickSurveyManage = async (row: Surveys) => {
        await fetchSurveyItems(row.surveyId);
        setSelectedSurveys(row);
        setModal1(true);
    };

    const handleCloseSurveyManage = () => {
        setModal1(false);
        setSelectedSurveys(null);
    };

    const handleSurveyItemOrderUp = async (row: SurveyItems) => {
        await updateSurveyItemOrderUp(row.surveyItemId);
        await fetchSurveyItems(selectedSurveys.surveyId);
    };

    const handleSurveyItemOrderDown = async (row: SurveyItems) => {
        await updateSurveyItemOrderDown(row.surveyItemId);
        await fetchSurveyItems(selectedSurveys.surveyId);
    };

    const handleClickSurveyItemDetail = async (row: SurveyItems) => {
        await fetchSurveyItemDetail(row.surveyItemId);
        setSelectedSurveyItem(row);
        setIsEdit(true);
        setPopup(true);
    };

    const handleCloseSurveyItemDetail = () => {
        setPopup(false);
        setSelectedSurveyItem(null);
        setUpdateSurveyItemRequest(null);
        setCreateSurveyItemRequest(null);
    };

    const handleUpdateSurveyItem = async () => {
        await updateSurveyItem();
        await fetchSurveyItems(selectedSurveys.surveyId);
        handleCloseSurveyItemDetail();
    };

    const handleClickCreateSurveyItem = async () => {
        setCreateSurveyItemRequest({
            surveyId: selectedSurveys?.surveyId,
            respType: 0,
            respTypeNm: '',
            activeFlag: 'Y',
            duplicateRespFlag: 'N',
            itemQuestion: '',
            surveyItemOptionList: [],
        });
        setIsEdit(false);
        setPopup(true);
    };

    const handleCloseCreateSurveyItem = () => {
        setPopup(false);
        setCreateSurveyItemRequest(null);
    };

    const handleCreateSurveyItem = async () => {
        await createSurveyItem();
        await fetchSurveyItems(selectedSurveys.surveyId);
        handleCloseCreateSurveyItem();
    };

    useEffect(() => {
        fetchSurveysData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        fetchSurveysDataCopy();
    }, [pageCopy]);

    useEffect(() => {
        setPageCopy(1);
    }, [pageSizeCopy]);

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter
                        label="설문제목"
                        value={filters.keyword}
                        onChange={(value) => setFilters({ ...filters, keyword: value })}
                        placeholder="설문제목 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={surveysList}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>설문제목</div>,
                                width: 200,
                                textAlign: 'left',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickSurveyDetail(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'postingStartDate',
                                title: '시작일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div className="text-center">{row.postingStartDate.split('T')[0]}</div>,
                            },
                            {
                                accessor: 'postingEndDate',
                                title: '종료일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div className="text-center">{row.postingEndDate.split('T')[0]}</div>,
                            },
                            {
                                accessor: 'activeFlag',
                                title: '상태',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: '관리(항목)',
                                title: '선택',
                                width: 50,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickSurveyManage(row)}>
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
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={(row) => handleClickCreateSurvey()}>
                            등록
                        </button>
                    </div>
                </div>
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                        <ModalCloseButton handleCloseModal={() => setModal1(false)} />
                                        <ModalTitle title="설문관리 상세" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setModal1(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                <FormField.Input label="설문제목" id="programCode" value={`${selectedSurveys?.title}`} maxLength={100} placeholder="설문제목" readOnly />
                                                <FormField.Input
                                                    label="게시기간"
                                                    id="programCode"
                                                    value={`${selectedSurveys?.postingStartDate.split('T')[0]} ~ ${selectedSurveys?.postingEndDate.split('T')[0]}`}
                                                    maxLength={100}
                                                    placeholder="게시기간 표출"
                                                    readOnly
                                                />
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={surveyItemsList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'displayOrder',
                                                                title: '번호',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'itemQuestion',
                                                                title: '설문항목',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickSurveyItemDetail(row)}>
                                                                        {row.itemQuestion as ReactNode}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'respTypeNm',
                                                                title: '형식',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'optionCount',
                                                                title: '보기개수',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },

                                                            {
                                                                accessor: 'duplicateRespFlag',
                                                                title: '중복설정',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'activeFlag',
                                                                title: '표출여부',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'orderNumber',
                                                                title: '순번지정',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex w-full items-center justify-center gap-2 ltr:ml-auto rtl:mr-auto">
                                                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleSurveyItemOrderDown(row)}>
                                                                            {'↓' as ReactNode}
                                                                        </div>
                                                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleSurveyItemOrderUp(row)}>
                                                                            {'↑' as ReactNode}
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsItem}
                                                        recordsPerPage={pageSizeItem}
                                                        page={pageItem}
                                                        onPageChange={(p) => setPageItem(p)}
                                                        onRecordsPerPageChange={setPageSizeItem}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        sortStatus={sortStatus}
                                                        onSortStatusChange={setSortStatus}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                                <div className="mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleClickCreateSurveyItem()}>
                                                        등록
                                                    </button>
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSurveyManage()}>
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
                    <Dialog as="div" open={popup} onClose={() => handleCloseSurveyItemDetail()}>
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
                                        <ModalCloseButton handleCloseModal={handleCloseSurveyItemDetail} />
                                        <ModalTitle title={isEdit ? '설문항목 수정' : '설문항목 등록'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseSurveyItemDetail()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <div className="px-4 pt-4">
                                            {isEdit ? (
                                                <>
                                                    <div className="flex flex-col gap-10 md:flex-row md:items-start">
                                                        <div className="flex w-64 gap-4">
                                                            <div className="flex w-[6.25rem] shrink-0 items-center font-medium">문장형식</div>
                                                            <select className="form-select w-40" value={updateSurveyItemRequest?.respType} disabled={isEdit}>
                                                                {Object.entries(respTypeList).map(([key, value]) => (
                                                                    <option key={key} value={key}>
                                                                        {value.respTypeNm}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div className="flex w-64 gap-4">
                                                            <div className="flex w-[6.25rem] items-center font-medium">보기개수</div>
                                                            <select
                                                                className="form-select w-40"
                                                                value={updateSurveyItemRequest?.surveyItemOptionList.length}
                                                                // disabled={isEdit || updateSurveyItemRequest?.respType !== 805}
                                                                disabled={updateSurveyItemRequest?.respType !== 805}
                                                                onChange={(e) => {
                                                                    const selectedValue = parseInt(e.target.value);
                                                                    const currentLength = updateSurveyItemRequest?.surveyItemOptionList.length || 0;

                                                                    if (selectedValue <= currentLength) {
                                                                        // 선택한 값이 현재 길이보다 작거나 같을 경우
                                                                        setUpdateSurveyItemRequest((prev) => ({
                                                                            ...prev,
                                                                            surveyItemOptionList: prev.surveyItemOptionList.slice(0, selectedValue),
                                                                        }));
                                                                    } else {
                                                                        // 선택한 값이 현재 길이보다 클 경우
                                                                        const newOptions = Array.from({ length: selectedValue - currentLength }, (_, index) => ({
                                                                            surveyItemId: updateSurveyItemRequest?.surveyItemId,
                                                                            num: currentLength + index + 1, // 순서에 맞춰 num 설정
                                                                            content: '',
                                                                            activeFlag: 'Y',
                                                                            inputFlag: 'N',
                                                                        }));
                                                                        setUpdateSurveyItemRequest((prev) => ({
                                                                            ...prev,
                                                                            surveyItemOptionList: [...prev.surveyItemOptionList, ...newOptions],
                                                                        }));
                                                                    }
                                                                }}
                                                            >
                                                                <option>드랍다운</option>
                                                                {[...Array(10)].map((_, i) => (
                                                                    <option key={i + 1}>{i + 1}</option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div className="flex w-80 flex-col gap-2">
                                                            <FormField.Radio
                                                                label="상태"
                                                                name="activeFlag"
                                                                options={[
                                                                    { label: '사용', value: 'Y' },
                                                                    { label: '미사용', value: 'N' },
                                                                ]}
                                                                value={updateSurveyItemRequest?.activeFlag as 'Y' | 'N'}
                                                                onChange={(value: 'Y' | 'N') => {
                                                                    setUpdateSurveyItemRequest((prev) => {
                                                                        if (!prev) return prev;
                                                                        return {
                                                                            ...prev,
                                                                            activeFlag: value,
                                                                        };
                                                                    });
                                                                }}
                                                                required
                                                                className="text-nowrap"
                                                            />

                                                            <FormField.Radio
                                                                label="중복응답설정"
                                                                name="duplicateRespFlag"
                                                                options={[
                                                                    { label: '사용', value: 'Y' },
                                                                    { label: '미사용', value: 'N' },
                                                                ]}
                                                                value={updateSurveyItemRequest?.duplicateRespFlag as 'Y' | 'N'}
                                                                onChange={(value: 'Y' | 'N') => {
                                                                    setUpdateSurveyItemRequest((prev) => {
                                                                        if (!prev) return prev;
                                                                        return {
                                                                            ...prev,
                                                                            duplicateRespFlag: value,
                                                                        };
                                                                    });
                                                                }}
                                                                required
                                                                className="text-nowrap"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="mt-4">
                                                        <FormField.TextArea
                                                            label="설문항목"
                                                            id="description"
                                                            value={updateSurveyItemRequest?.itemQuestion ?? ''}
                                                            maxLength={300}
                                                            onChange={(e) => {
                                                                setCreateSurveyItemRequest((prev) => {
                                                                    if (!prev) return prev;
                                                                    return {
                                                                        ...prev,
                                                                        itemQuestion: e.target.value,
                                                                    };
                                                                });
                                                            }}
                                                        />
                                                    </div>

                                                    {updateSurveyItemRequest?.respType === 805 && (
                                                        <>
                                                            <div className="mt-4 w-full">
                                                                <div className="flex w-full gap-4">
                                                                    <div className="mt-1 w-[6.25em] shrink-0 font-medium">보기(선다형)</div>
                                                                    <div className="flex w-full flex-col gap-4">
                                                                        {updateSurveyItemRequest?.surveyItemOptionList.map((item, index) => (
                                                                            <div className="flex flex-col gap-2">
                                                                                <hr className="my-4 w-full border-t border-gray-300" />
                                                                                <FormField.Input
                                                                                    label={`보기-${index + 1}`}
                                                                                    id={`optionContent-${index}`}
                                                                                    value={item.content ?? ''}
                                                                                    onChange={(e) => {
                                                                                        setUpdateSurveyItemRequest((prev) => {
                                                                                            if (!prev) return prev;
                                                                                            return {
                                                                                                ...prev,
                                                                                                surveyItemOptionList:
                                                                                                    prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                        idx === index ? { ...option, content: e.target.value } : option
                                                                                                    ) ?? [],
                                                                                            };
                                                                                        });
                                                                                    }}
                                                                                    required
                                                                                    maxLength={100}
                                                                                    placeholder="설문항목 입력"
                                                                                />

                                                                                <FormField.Radio
                                                                                    label="사용여부"
                                                                                    name={`optionActiveFlag-${index}`}
                                                                                    options={[
                                                                                        { label: '사용', value: 'Y' },
                                                                                        { label: '미사용', value: 'N' },
                                                                                    ]}
                                                                                    value={item.activeFlag as 'Y' | 'N'}
                                                                                    onChange={(value: 'Y' | 'N') => {
                                                                                        setUpdateSurveyItemRequest((prev) => {
                                                                                            if (!prev) return prev;
                                                                                            return {
                                                                                                ...prev,
                                                                                                surveyItemOptionList:
                                                                                                    prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                        idx === index ? { ...option, activeFlag: value } : option
                                                                                                    ) ?? [],
                                                                                            };
                                                                                        });
                                                                                    }}
                                                                                    required
                                                                                />

                                                                                <FormField.Radio
                                                                                    label="기타인 경우"
                                                                                    name={`inputFlag-${index}`}
                                                                                    options={[
                                                                                        { label: 'Yes', value: 'Y' },
                                                                                        { label: 'No', value: 'N' },
                                                                                    ]}
                                                                                    value={item.inputFlag as 'Y' | 'N'}
                                                                                    onChange={(value: 'Y' | 'N') => {
                                                                                        setUpdateSurveyItemRequest((prev) => {
                                                                                            if (!prev) return prev;
                                                                                            return {
                                                                                                ...prev,
                                                                                                surveyItemOptionList:
                                                                                                    prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                        idx === index ? { ...option, inputFlag: value } : option
                                                                                                    ) ?? [],
                                                                                            };
                                                                                        });
                                                                                    }}
                                                                                    required
                                                                                />
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}
                                                </>
                                            ) : (
                                                <>
                                                    <div className="flex flex-col gap-10 md:flex-row md:items-start">
                                                        <div className="flex w-64 gap-4">
                                                            <div className="flex w-[6.25rem] shrink-0 items-center font-medium">문장형식</div>
                                                            <select
                                                                className="form-select w-40"
                                                                value={createSurveyItemRequest?.respType}
                                                                onChange={(e) => {
                                                                    const selectedValue = parseInt(e.target.value);
                                                                    setCreateSurveyItemRequest((prev) => ({
                                                                        ...prev,
                                                                        respType: selectedValue,
                                                                        respTypeNm: respTypeList[selectedValue].respTypeNm,
                                                                        surveyItemOptionList: [],
                                                                    }));
                                                                }}
                                                            >
                                                                {Object.entries(respTypeList).map(([key, value]) => (
                                                                    <option key={key} value={key}>
                                                                        {value.respTypeNm}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div className="flex w-64 gap-4">
                                                            <div className="flex w-[6.25rem] items-center font-medium">보기개수</div>
                                                            <select
                                                                className="form-select w-40"
                                                                value={createSurveyItemRequest?.surveyItemOptionList.length}
                                                                disabled={createSurveyItemRequest?.respType !== 805}
                                                                onChange={(e) => {
                                                                    const selectedValue = parseInt(e.target.value);
                                                                    const currentLength = createSurveyItemRequest?.surveyItemOptionList.length || 0;

                                                                    if (selectedValue <= currentLength) {
                                                                        // 선택한 값이 현재 길이보다 작거나 같을 경우
                                                                        setCreateSurveyItemRequest((prev) => ({
                                                                            ...prev,
                                                                            surveyItemOptionList: prev.surveyItemOptionList.slice(0, selectedValue),
                                                                        }));
                                                                    } else {
                                                                        // 선택한 값이 현재 길이보다 클 경우
                                                                        const newOptions = Array.from({ length: selectedValue - currentLength }, (_, index) => ({
                                                                            surveyItemId: createSurveyItemRequest?.surveyItemId,
                                                                            num: currentLength + index + 1, // 순서에 맞춰 num 설정
                                                                            content: '',
                                                                            activeFlag: 'Y',
                                                                            inputFlag: 'N',
                                                                        }));
                                                                        setCreateSurveyItemRequest((prev) => ({
                                                                            ...prev,
                                                                            surveyItemOptionList: [...prev.surveyItemOptionList, ...newOptions],
                                                                        }));
                                                                    }
                                                                }}
                                                            >
                                                                <option>드랍다운</option>
                                                                {[...Array(10)].map((_, i) => (
                                                                    <option key={i + 1}>{i + 1}</option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div className="flex w-80 flex-col gap-2">
                                                            <FormField.Radio
                                                                label="상태"
                                                                name="activeFlag"
                                                                options={[
                                                                    { label: '사용', value: 'Y' },
                                                                    { label: '미사용', value: 'N' },
                                                                ]}
                                                                value={createSurveyItemRequest?.activeFlag as 'Y' | 'N'}
                                                                onChange={(value: 'Y' | 'N') => {
                                                                    setCreateSurveyItemRequest((prev) => {
                                                                        if (!prev) return prev;
                                                                        return {
                                                                            ...prev,
                                                                            activeFlag: value,
                                                                        };
                                                                    });
                                                                }}
                                                                required
                                                                className="text-nowrap"
                                                            />

                                                            <FormField.Radio
                                                                label="중복응답설정"
                                                                name="duplicateRespFlag"
                                                                options={[
                                                                    { label: '사용', value: 'Y' },
                                                                    { label: '미사용', value: 'N' },
                                                                ]}
                                                                value={createSurveyItemRequest?.duplicateRespFlag as 'Y' | 'N'}
                                                                onChange={(value: 'Y' | 'N') => {
                                                                    setCreateSurveyItemRequest((prev) => {
                                                                        if (!prev) return prev;
                                                                        return {
                                                                            ...prev,
                                                                            duplicateRespFlag: value,
                                                                        };
                                                                    });
                                                                }}
                                                                required
                                                                className="text-nowrap"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="mt-4">
                                                        <FormField.TextArea
                                                            label="설문항목"
                                                            id="description"
                                                            value={createSurveyItemRequest?.itemQuestion}
                                                            maxLength={300}
                                                            onChange={(e) => {
                                                                setCreateSurveyItemRequest((prev) => {
                                                                    if (!prev) return prev;
                                                                    return {
                                                                        ...prev,
                                                                        itemQuestion: e.target.value,
                                                                    };
                                                                });
                                                            }}
                                                        />
                                                    </div>

                                                    {createSurveyItemRequest?.respType === 805 && (
                                                        <>
                                                            <div className="mt-4 w-full">
                                                                <div className="flex w-full gap-4">
                                                                    <div className="mt-1 w-[6.25rem] shrink-0 font-medium">보기(선다형)</div>
                                                                    <div className="flex w-full flex-col gap-4">
                                                                        {createSurveyItemRequest?.surveyItemOptionList.map((item, index) => (
                                                                            <div className="flex flex-col gap-2">
                                                                                <hr className="my-4 w-full border-t border-gray-300" />

                                                                                <FormField.Input
                                                                                    label={`보기-${index + 1}`}
                                                                                    name={`optionContent-${index}`}
                                                                                    placeholder="설문항목 입력"
                                                                                    value={item.content ?? ''}
                                                                                    onChange={(e) => {
                                                                                        setCreateSurveyItemRequest((prev) => {
                                                                                            if (!prev) return prev;
                                                                                            return {
                                                                                                ...prev,
                                                                                                surveyItemOptionList:
                                                                                                    prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                        idx === index ? { ...option, content: e.target.value } : option
                                                                                                    ) ?? [],
                                                                                            };
                                                                                        });
                                                                                    }}
                                                                                    required
                                                                                />

                                                                                <div className="flex gap-4">
                                                                                    <FormField.Radio
                                                                                        label="사용여부"
                                                                                        name={`optionActiveFlag-${index}`}
                                                                                        options={[
                                                                                            { label: '사용', value: 'Y' },
                                                                                            { label: '미사용', value: 'N' },
                                                                                        ]}
                                                                                        value={item.activeFlag as 'Y' | 'N'}
                                                                                        onChange={(value: 'Y' | 'N') => {
                                                                                            setCreateSurveyItemRequest((prev) => {
                                                                                                if (!prev) return prev;
                                                                                                return {
                                                                                                    ...prev,
                                                                                                    surveyItemOptionList:
                                                                                                        prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                            idx === index ? { ...option, activeFlag: value } : option
                                                                                                        ) ?? [],
                                                                                                };
                                                                                            });
                                                                                        }}
                                                                                        required
                                                                                    />
                                                                                </div>

                                                                                <div className="flex gap-4">
                                                                                    <FormField.Radio
                                                                                        label="기타인 경우"
                                                                                        name={`inputFlag-${index}`}
                                                                                        options={[
                                                                                            { label: 'Yes', value: 'Y' },
                                                                                            { label: 'No', value: 'N' },
                                                                                        ]}
                                                                                        value={item.inputFlag as 'Y' | 'N'}
                                                                                        onChange={(value: 'Y' | 'N') => {
                                                                                            setCreateSurveyItemRequest((prev) => {
                                                                                                if (!prev) return prev;
                                                                                                return {
                                                                                                    ...prev,
                                                                                                    surveyItemOptionList:
                                                                                                        prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                            idx === index ? { ...option, inputFlag: value } : option
                                                                                                        ) ?? [],
                                                                                                };
                                                                                            });
                                                                                        }}
                                                                                        required
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}
                                                </>
                                            )}
                                            {isEdit ? (
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleUpdateSurveyItem()}>
                                                        수정
                                                    </button>
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSurveyItemDetail()}>
                                                        목록
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleCreateSurveyItem()}>
                                                        등록
                                                    </button>
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSurveyItemDetail()}>
                                                        목록
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => handleCloseSurveyDetail()}>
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
                                        <ModalCloseButton handleCloseModal={handleCloseSurveyDetail} />
                                        <ModalTitle title={isEdit ? '설문관리 수정' : '설문관리 등록'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseSurveyDetail()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                <form>
                                                    <FormField.Input
                                                        label="설문제목"
                                                        id="surveyTitle"
                                                        value={isEdit ? `${updateSurveyRequest?.title}` : `${createSurveyRequest?.title}`}
                                                        onChange={(e) => {
                                                            if (isEdit) {
                                                                if (updateSurveyRequest) {
                                                                    setUpdateSurveyRequest({
                                                                        ...updateSurveyRequest,
                                                                        title: e.target.value,
                                                                    });
                                                                }
                                                            } else {
                                                                if (createSurveyRequest) {
                                                                    setCreateSurveyRequest({
                                                                        ...createSurveyRequest,
                                                                        title: e.target.value,
                                                                    });
                                                                }
                                                            }
                                                        }}
                                                        // required
                                                        maxLength={100}
                                                    />
                                                    <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                        <label htmlFor="date" className="w-[6.25rem] shrink-0">
                                                            생성일
                                                        </label>
                                                        <div className="flex gap-2">
                                                            <Flatpickr
                                                                value={isEdit ? updateSurveyRequest?.postingStartDate : createSurveyRequest?.postingStartDate}
                                                                options={{
                                                                    dateFormat: 'Y-m-d',
                                                                    position: isRtl ? 'auto right' : 'auto left',
                                                                    locale: Korean,
                                                                    disableMobile: true,
                                                                }}
                                                                className="form-input"
                                                                onChange={(date) => {
                                                                    if (isEdit) {
                                                                        if (updateSurveyRequest) {
                                                                            setUpdateSurveyRequest({
                                                                                ...updateSurveyRequest,
                                                                                postingStartDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                            });
                                                                        }
                                                                    } else {
                                                                        if (createSurveyRequest) {
                                                                            setCreateSurveyRequest({
                                                                                ...createSurveyRequest,
                                                                                postingStartDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                            });
                                                                        }
                                                                    }
                                                                }}
                                                                placeholder="시작일"
                                                            />
                                                            <Flatpickr
                                                                value={isEdit ? updateSurveyRequest?.postingEndDate : createSurveyRequest?.postingEndDate}
                                                                options={{
                                                                    dateFormat: 'Y-m-d',
                                                                    position: isRtl ? 'auto right' : 'auto left',
                                                                    locale: Korean,
                                                                    disableMobile: true,
                                                                }}
                                                                className="form-input"
                                                                onChange={(date) => {
                                                                    const formattedDate = new Date((date[0] ?? new Date()).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

                                                                    if (isEdit) {
                                                                        if (updateSurveyRequest) {
                                                                            setUpdateSurveyRequest({
                                                                                ...updateSurveyRequest,
                                                                                postingEndDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                            });
                                                                        }
                                                                    } else {
                                                                        if (createSurveyRequest) {
                                                                            setCreateSurveyRequest({
                                                                                ...createSurveyRequest,
                                                                                postingEndDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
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
                                                        value={
                                                            isEdit
                                                                ? (updateSurveyRequest?.activeFlag as 'Y' | 'N' | undefined) // Chuyển kiểu đúng
                                                                : (createSurveyRequest?.activeFlag as 'Y' | 'N' | undefined) // Chuyển kiểu đúng
                                                        }
                                                        onChange={(value: 'Y' | 'N') => {
                                                            if (isEdit) {
                                                                setUpdateSurveyRequest((prev) => ({
                                                                    ...prev!,
                                                                    activeFlag: value, // Đảm bảo kiểu dữ liệu hợp lệ
                                                                }));
                                                            } else {
                                                                setCreateSurveyRequest((prev) => ({
                                                                    ...prev!,
                                                                    activeFlag: value, // Đảm bảo kiểu dữ liệu hợp lệ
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
                                                                        value={surveySearchTypeCopy}
                                                                        onChange={(e) => setSurveySearchTypeCopy(e.target.value)}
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
                                                                        value={surveySearchCopy}
                                                                        onChange={(e) => setSurveySearchCopy(e.target.value)}
                                                                        onKeyDown={(e) => {
                                                                            if (e.key === 'Enter') {
                                                                                handleSurveySearchCopy();
                                                                            }
                                                                        }}
                                                                    />

                                                                    <button
                                                                        type="button"
                                                                        className="tta-btn tta-btn--md tta-btn-primary w-28 "
                                                                        onClick={() => {
                                                                            handleSurveySearchCopy();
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
                                                                        records={surveysListCopy}
                                                                        noRecordsText="등록된 데이터가 없습니다."
                                                                        columns={[
                                                                            {
                                                                                accessor: 'rowNum',
                                                                                title: '번호',
                                                                                sortable: false,
                                                                            },
                                                                            {
                                                                                accessor: 'title',
                                                                                title: '설문제목',
                                                                                sortable: false,
                                                                            },
                                                                            {
                                                                                accessor: 'postingStartDate',
                                                                                title: '시작일',
                                                                                sortable: false,
                                                                                render: (row) => <div className="text-center">{new Date(row.postingStartDate).toISOString().split('T')[0]}</div>,
                                                                            },
                                                                            {
                                                                                accessor: 'postingEndDate',
                                                                                title: '종료일',
                                                                                sortable: false,
                                                                                render: (row) => <div className="text-center">{new Date(row.postingEndDate).toISOString().split('T')[0]}</div>,
                                                                            },
                                                                            {
                                                                                accessor: 'select',
                                                                                title: 'Copy 적용',
                                                                                sortable: false,
                                                                                render: (row) => (
                                                                                    <div className="text-center">
                                                                                        <input
                                                                                            type="radio"
                                                                                            className="h-4 w-4"
                                                                                            checked={createSurveyRequest?.copiedSurveyId === row.surveyId}
                                                                                            onChange={() =>
                                                                                                setCreateSurveyRequest({
                                                                                                    ...createSurveyRequest,
                                                                                                    copiedSurveyId: createSurveyRequest?.copiedSurveyId === row.surveyId ? 0 : row.surveyId,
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
                                                        <div className="mt-6 flex items-center justify-end gap-2">
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleUpdateSurvey()}>
                                                                수정
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSurveyDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="mt-6 flex items-center justify-end gap-2">
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => handleCreateSurvey()}>
                                                                등록
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseCreateSurvey()}>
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

export default ServeyManagerListTable;
