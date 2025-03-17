'use client';

import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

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
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton, EditButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';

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

    const [surveyItemsList, setSurveyItemsList] = useState<GetSurveyItemsResponse>([]);
    const [totalRecordsItem, setTotalRecordsItem] = useState(0);
    const PAGE_SIZES_ITEM = [10, 20, 30, 50, 100];
    const [pageSizeItem, setPageSizeItem] = useState(PAGE_SIZES_ITEM[0]);
    const [pageItem, setPageItem] = useState(1);
    const [selectedSurveyItem, setSelectedSurveyItem] = useState<GetSurveyItemResponse | null>(null);
    const [updateSurveyItemRequest, setUpdateSurveyItemRequest] = useState<UpdateSurveyItemRequestDTO | null>(null);
    const [createSurveyItemRequest, setCreateSurveyItemRequest] = useState<CreateSurveyItemRequestDTO | null>(null);

    const [modal, setModal] = useState(false); // 설문 수정/등록
    const [modal1, setModal1] = useState(false); // 설문 항목 관리
    const [popup, setPopup] = useState(false);

    const [isEdit, setIsEdit] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState({
        keyword: '',
    });

    const defaultFilters = {
        keyword: '',
    };

    let fixedFilters = {
        keyword: '',
    };

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isSurveryItemCreateModalOpen, setIsSurveryItemCreateModalOpen] = useState(false);
    const [isSurveryItemUpdateModalOpen, setIsSurveryItemUpdateModalOpen] = useState(false);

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

    const [surveySearchCopy, setSurveySearchCopy] = useState<string>('');
    const [surveySearchTypeCopy, setSurveySearchTypeCopy] = useState<string | null>(cols[0].accessor);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>설문 제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => (
                <UnderlineButton 
                    onClick={() => handleClickSurveyDetail(row)} 
                    text={row.title as ReactNode} 
                    className="whitespace-pre-wrap break-words underline cursor-pointer text-blue-500 hover:text-blue-700"
                />
            ),
        },
        {
            accessor: 'postingStartDate',
            title: '시작일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.postingStartDate.split('T')[0]}</div>,
        },
        {
            accessor: 'postingEndDate',
            title: '종료일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.postingEndDate.split('T')[0]}</div>,
        },
        {
            accessor: 'activeFlag',
            title: '상태',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <EditButton onClick={() => handleClickSurveyManage(row)} text='수정' />
            ),
        },
    ];

    const columns2 = [
        {
            accessor: 'displayOrder',
            title: '번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'itemQuestion',
            title: '설문항목',
            textAlign: 'center',
            width: 250,
            render: (row) => (
                <UnderlineButton 
                    onClick={() => handleClickSurveyItemDetail(row)} 
                    text={row.itemQuestion as ReactNode} 
                    className="whitespace-pre-wrap break-words underline cursor-pointer text-blue-500 hover:text-blue-700 text-left"
                />
            ),
        },
        {
            accessor: 'respTypeNm',
            title: '형식',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'optionCount',
            title: '보기개수',
            textAlign: 'center',
            width: 100,
        },

        {
            accessor: 'duplicateRespFlag',
            title: '중복설정',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'activeFlag',
            title: '표출여부',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'orderNumber',
            title: '순번지정',
            textAlign: 'center',
            width: 100,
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
    ];

    const columns3 = [
        {
            accessor: 'rowNum',
            title: '번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>설문 제목</div>,
            textAlign: 'left',
            width: 350,
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">{row.title}</div>
            ),
        },
        {
            accessor: 'postingStartDate',
            title: '시작일',
            textAlign: 'center',
            width: 150,
            render: (row) => <div className="text-center">{new Date(row.postingStartDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'postingEndDate',
            title: '종료일',
            textAlign: 'center',
            width: 150,
            render: (row) => <div className="text-center">{new Date(row.postingEndDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'select',
            title: '적용',
            sortable: false,
            textAlign: 'center',
            width: 100,
            render: (row) => (
                <div 
                    className="flex items-center justify-center cursor-pointer"
                    onClick={() => {
                        setCreateSurveyRequest({
                            ...createSurveyRequest,
                            copiedSurveyId: createSurveyRequest?.copiedSurveyId === row.surveyId ? 0 : row.surveyId,
                        });
                    }}
                >
                    <input
                        type="radio"
                        className="h-4 w-4 cursor-pointer"
                        checked={createSurveyRequest?.copiedSurveyId === row.surveyId}
                        onChange={() => {}}
                    />
                </div>
            ),
        },
    ];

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
            const response = await postGetSurveyItems(reqDTO, pageItem - 1, pageSizeItem);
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

    const handleSurveySearchCopy = () => {
        if (pageCopy === 1) {
            fetchSurveysDataCopy();
        } else {
            setPageCopy(1);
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
        setTimeout(() => {
            setSelectedSurveys(null);
            setUpdateSurveyRequest(null);
            setCreateSurveyRequest(null);
            setPageCopy(1);
        }, 100);
    };

    const handleUpdateSurvey = async () => {
        setIsUpdateModalOpen(false);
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
        setIsCreateModalOpen(false);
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
        setTimeout(() => {
            setSelectedSurveyItem(null);
            setUpdateSurveyItemRequest(null);
            setCreateSurveyItemRequest(null);
        }, 100);
    };

    const handleUpdateSurveyItem = async () => {
        setIsSurveryItemUpdateModalOpen(false);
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
        setTimeout(() => {
            setCreateSurveyItemRequest(null);
        }, 100);
    };

    const handleCreateSurveyItem = async () => {
        setIsSurveryItemCreateModalOpen(false);
        await createSurveyItem();
        await fetchSurveyItems(selectedSurveys.surveyId);
        handleCloseCreateSurveyItem();
    };

    const handleCloseSurveyDetailItems = () => {
        setModal1(false);
        setTimeout(() => {
            setSelectedSurveys(null);
            setPageItem(1);
        }, 100);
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
        setPageItem(1);
    }, [pageSizeItem]);

    useEffect(() => {
        fetchSurveysDataCopy();
    }, [pageCopy]);

    useEffect(() => {
        setPageCopy(1);
    }, [pageSizeCopy]);

    useEffect(() => {
        fetchSurveyItems(selectedSurveys?.surveyId);
    }, [pageItem]);

    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={() => handleClickCreateSurvey()} />}>
                    <TextFilter
                        label="설문제목"
                        value={filters.keyword}
                        onChange={(value) => setFilters({ ...filters, keyword: value })}
                        placeholder="설문제목 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={surveysList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={handleCloseSurveyDetailItems}>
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
                                        <ModalCloseButton handleCloseModal={handleCloseSurveyDetailItems} />
                                        <ModalTitle title="설문관리 상세" />
                                        <>
                                            <div className="pt-4">
                                                <FormField.Input label="설문제목" id="programCode" value={`${selectedSurveys?.title}`} maxLength={100} placeholder="설문제목" readOnly />
                                                <FormField.Input
                                                    label="게시기간"
                                                    id="programCode"
                                                    value={`${selectedSurveys?.postingStartDate.split('T')[0]} ~ ${selectedSurveys?.postingEndDate.split('T')[0]}`}
                                                    maxLength={100}
                                                    placeholder="게시기간 표출"
                                                    readOnly
                                                />
                                                <DataTableWrapper
                                                    columns={columns2}
                                                    data={surveyItemsList}
                                                    totalRecords={totalRecordsItem}
                                                    pageSize={pageSizeItem}
                                                    page={pageItem}
                                                    onPageChange={(newPage) => setPageItem(newPage)}
                                                />

                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" text="목록" onClick={handleCloseSurveyDetailItems} />
                                                    <UpdateFormButton type="button" text="설문추가" onClick={() => handleClickCreateSurveyItem()} />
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
                                        <div className="pt-4">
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
                                                                setUpdateSurveyItemRequest((prev) => {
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
                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" text="목록" onClick={() => handleCloseSurveyItemDetail()} />
                                                    <UpdateFormButton type="button" onClick={() => setIsSurveryItemUpdateModalOpen(true)} />
                                                </div>
                                            ) : (
                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" text="목록" onClick={() => handleCloseSurveyItemDetail()} />
                                                    <CreateFormButton type="button" onClick={() => setIsSurveryItemCreateModalOpen(true)} />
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[65rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseSurveyDetail} />
                                        <ModalTitle title={isEdit ? '설문관리 수정' : '설문관리 등록'} />
                                        <div className="pt-4">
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
                                                    required
                                                    maxLength={100}
                                                />

                                                <FormField.DatePickerPeriod
                                                    label="게시기간"
                                                    startDate={isEdit ? updateSurveyRequest?.postingStartDate : createSurveyRequest?.postingStartDate}
                                                    endDate={isEdit ? updateSurveyRequest?.postingEndDate : createSurveyRequest?.postingEndDate}
                                                    onStartDateChange={(value) => {
                                                        if (isEdit) {
                                                            setUpdateSurveyRequest({ ...updateSurveyRequest, postingStartDate: value.split("T")[0] });
                                                        } else {
                                                            setCreateSurveyRequest({ ...createSurveyRequest, postingStartDate: value.split("T")[0] });
                                                        }
                                                    }}
                                                    onEndDateChange={(value) => {
                                                        if (isEdit) {
                                                            setUpdateSurveyRequest({ ...updateSurveyRequest, postingEndDate: value.split("T")[0] });
                                                        } else {
                                                            setCreateSurveyRequest({ ...createSurveyRequest, postingEndDate: value.split("T")[0] });
                                                        }
                                                    }}
                                                    required
                                                />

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
                                                    required
                                                />
                                                {!isEdit && (
                                                    <div className="mb-4 gap-4 sm:flex">
                                                        <label htmlFor="active" className="w-[6.25rem] shrink-0 break-keep font-medium">
                                                            기존데이터 복사 여부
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
                                                            <div className="w-full">
                                                                <DataTableWrapper
                                                                    className="w-full"
                                                                    columns={columns3}
                                                                    data={surveysListCopy}
                                                                    totalRecords={totalRecordsCopy}
                                                                    pageSize={pageSizeCopy}
                                                                    page={pageCopy}
                                                                    onPageChange={(page) => setPageCopy(page)}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                                {isEdit ? (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseSurveyDetail()} />
                                                        <UpdateFormButton type="button" onClick={() => setIsUpdateModalOpen(true)} />
                                                    </div>
                                                ) : (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseCreateSurvey()} />
                                                        <CreateFormButton type="button" onClick={() => setIsCreateModalOpen(true)} />
                                                    </div>
                                                )}
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>


            <CheckModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onConfirm={handleCreateSurvey}
                type="create"
                title="설문 등록"
                message="설문을 등록하시겠습니까?"
            />
            
            <CheckModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                onConfirm={handleUpdateSurvey}
                type="update"
                title="설문 수정"
                message="설문을 수정하시겠습니까?"
            />

            <CheckModal
                isOpen={isSurveryItemCreateModalOpen}
                onClose={() => setIsSurveryItemCreateModalOpen(false)}
                onConfirm={handleCreateSurveyItem}
                type="create"
                title="설문항목 등록"
                message="설문항목을 등록하시겠습니까?"
            />

            <CheckModal
                isOpen={isSurveryItemUpdateModalOpen}
                onClose={() => setIsSurveryItemUpdateModalOpen(false)}
                onConfirm={handleUpdateSurveyItem}
                type="update"
                title="설문항목 수정"
                message="설문항목을 수정하시겠습니까?"
            />



        </>
    );
};

export default ServeyManagerListTable;
