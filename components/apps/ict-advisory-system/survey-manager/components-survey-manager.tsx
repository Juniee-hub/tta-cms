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
    DeleteSurveyRequestDTO,
    DeleteSurveyItemRequestDTO,
} from '@/types/advisorySystem/parameters';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton, EditButton, DeleteButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { CreateCmsSurveyRequestSchema, UpdateCmsSurveyRequestSchema, CreateCmsSurveyItemRequestSchema, UpdateCmsSurveyItemRequestSchema,
    CreateCmsSurveyRequestDTO, UpdateCmsSurveyRequestDTO, CreateCmsSurveyItemRequestDTO, UpdateCmsSurveyItemRequestDTO, 
 } from '@/types/apps/ict-advisory-system/survey-manager/schema';
import { DataTableColumn } from 'mantine-datatable';
import LoadingDialog from '@/components/common/form/Loading';

const respTypeList = {
    // 0: { respTypeNm: '드랍다운', respType: 0 },
    805: { respTypeNm: '선다형', respType: 805 },
    806: { respTypeNm: '입력형', respType: 806 },
};

const defaultFormData: CreateSurveyRequestDTO & UpdateSurveyRequestDTO = {
    surveyId: 0,
    title: '',
    postingStartDate: new Date().toISOString(),
    postingEndDate: new Date().toISOString(),
    activeFlag: 'Y',
    copiedSurveyId: null as number | null,
};

// 유효성검사는 2015-02-02 형식
const defaultFormDataForValidation = {
    surveyId: 0,
    title: '',
    postingStartDate: new Date().toISOString().split('T')[0],
    postingEndDate: new Date().toISOString().split('T')[0],
    activeFlag: 'Y',
    copiedSurveyId: undefined,
};

const defaultFormDataItem: CreateSurveyItemRequestDTO & UpdateSurveyItemRequestDTO = {
    surveyItemId: 0,
    respType: 0,
    // respTypeNm: '',
    activeFlag: 'Y',
    duplicateRespFlag: 'N',
    itemQuestion: '',
    surveyId: 0,
    surveyItemOptionList: [],
};

const defaultFilters = {
    keyword: '',
};

let fixedFilters = defaultFilters;

const ServeyManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [surveysList, setSurveysList] = useState<Surveys[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedSurveys, setSelectedSurveys] = useState<GetSurveyResponse | null>(null);
    const [updateSurveyRequest, setUpdateSurveyRequest] = useState<UpdateSurveyRequestDTO>(defaultFormData);
    const [createSurveyRequest, setCreateSurveyRequest] = useState<CreateSurveyRequestDTO>(defaultFormData);

    const [pageCopy, setPageCopy] = useState(1);
    const PAGE_SIZES_COPY = [10, 20, 30, 50, 100];
    const [pageSizeCopy, setPageSizeCopy] = useState(PAGE_SIZES_COPY[0]);
    const [surveysListCopy, setSurveysListCopy] = useState<Surveys[]>([]);
    const [totalRecordsCopy, setTotalRecordsCopy] = useState(0);

    const [surveyItemsList, setSurveyItemsList] = useState<SurveyItems[]>([]);
    const [totalRecordsItem, setTotalRecordsItem] = useState(0);
    const PAGE_SIZES_ITEM = [10, 20, 30, 50, 100];
    const [pageSizeItem, setPageSizeItem] = useState(PAGE_SIZES_ITEM[0]);
    const [pageItem, setPageItem] = useState(1);
    // const [selectedSurveyItem, setSelectedSurveyItem] = useState<GetSurveyItemResponse | null>(null);
    const [formDataItem, setFormDataItem] = useState<CreateSurveyItemRequestDTO | UpdateSurveyItemRequestDTO>(defaultFormDataItem);

    const [modal, setModal] = useState(false); // 설문 수정/등록
    const [modal1, setModal1] = useState(false); // 설문 항목 관리
    const [popup, setPopup] = useState(false);

    const [isEdit, setIsEdit] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState({
        keyword: '',
    });

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isSurveryItemCreateModalOpen, setIsSurveryItemCreateModalOpen] = useState(false);
    const [isSurveryItemUpdateModalOpen, setIsSurveryItemUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isDeleteItemModalOpen, setIsDeleteItemModalOpen] = useState(false);
    const [deleteSurveyId, setDeleteSurveyId] = useState(0);
    const [deleteSurveyItemId, setDeleteSurveyItemId] = useState(0);

    const [isLoading, setIsLoading] = useState(false);

    const {
        postGetSurveys,
        postGetSurvey,
        postUpdateSurvey,
        postCreateSurvey,
        postDeleteSurvey,
        postGetSurveyItems,
        postUpdateSurveyItemOrderUp,
        postUpdateSurveyItemOrderDown,
        postGetSurveyItem,
        postUpdateSurveyItem,
        postCreateSurveyItem,
        postDeleteSurveyItem,
    } = useApiAdvisorySystem();

    const cols = [{ accessor: 'title', title: '설문 제목' }];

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
            title: '설문 제목',
            width: 350,
            textAlign: 'center',
            render: (row) => (
                <UnderlineButton
                    // onClick={() => handleClickSurveyDetail(row)}
                    onClick={() => handleClickSurveyManage(row)}
                    text={row.title as ReactNode}
                    className="cursor-pointer whitespace-pre-wrap break-keep text-blue-500 underline hover:text-blue-700 text-left"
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
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="flex justify-center gap-2">
                <DeleteButton onClick={() => {
                    setDeleteSurveyId(row.surveyId);
                    setIsDeleteModalOpen(true);
                }}
                text="삭제"
                disabled={row.activeFlag === 'Y'}
                />
                <EditButton onClick={() => handleClickSurveyDetail(row)} text="수정" />
            </div>,
        },
    ] as DataTableColumn<Surveys>[];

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
                    className="cursor-pointer whitespace-pre-wrap break-keep text-left text-blue-500 underline hover:text-blue-700"
                />
            ),
        },
        {
            accessor: 'respTypeNm',
            title: '설문 형식',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'optionCount',
            title: '보기 개수',
            textAlign: 'center',
            width: 100,
        },

        {
            accessor: 'duplicateRespFlag',
            title: '중복 설정',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'orderNumber',
            title: '표출 순서 변경',
            textAlign: 'center',
            width: 150,
            render: (row) => (
                <div className="flex w-full items-center justify-center gap-2 ltr:ml-auto rtl:mr-auto">
                    <div className={`${selectedSurveys?.activeFlag === 'Y' ? 'cursor-not-allowed' : 'cursor-pointer text-blue-600 hover:text-blue-800 '}`} onClick={() => handleSurveyItemOrderDown(row)}>
                    {/* <div className={`cursor-pointer text-blue-600 hover:text-blue-800}`} onClick={() => handleSurveyItemOrderDown(row)}> */}
                        {'↓' as ReactNode}
                    </div>
                    <div className={`${selectedSurveys?.activeFlag === 'Y' ? 'cursor-not-allowed' : 'cursor-pointer text-blue-600 hover:text-blue-800 '}`} onClick={() => handleSurveyItemOrderUp(row)}>
                    {/* // <div className={`cursor-pointer text-blue-600 hover:text-blue-800`} onClick={() => handleSurveyItemOrderUp(row)}> */}
                        {'↑' as ReactNode}
                    </div>
                </div>
            ),
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (row) => <div className="flex justify-center gap-2">
                <DeleteButton onClick={() => {
                    setDeleteSurveyItemId(row.surveyItemId);
                    setIsDeleteItemModalOpen(true);
                }}
                text="삭제"
                disabled={selectedSurveys?.activeFlag === 'Y'}
                />
            </div>,
        },
    ] as DataTableColumn<SurveyItems>[];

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
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.title}</div>,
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
                    className="flex cursor-pointer items-center justify-center"
                    onClick={() => {
                        setCreateSurveyRequest({
                            ...createSurveyRequest,
                            copiedSurveyId: createSurveyRequest?.copiedSurveyId === row.surveyId ? 0 : row.surveyId,
                        });
                    }}
                >
                    <input type="radio" className="h-4 w-4 cursor-pointer" checked={createSurveyRequest?.copiedSurveyId === row.surveyId} onChange={() => {}} />
                </div>
            ),
        },
    ] as DataTableColumn<Surveys>[];

    const {
        handleSubmit: handleSubmitMain,
        formState: { errors: errorsMain },
        setValue: setValueMain,
        reset: resetMain,
    } = useForm<CreateCmsSurveyRequestDTO | UpdateCmsSurveyRequestDTO>({
        resolver: zodResolver(isEdit ? (UpdateCmsSurveyRequestSchema as any) : (CreateCmsSurveyRequestSchema as any)),
        defaultValues: {
            ...defaultFormDataForValidation,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmitMain = handleSubmitMain(
        async (data) => {
            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
        }
    );


    const {
        handleSubmit: handleSubmitItem,
        formState: { errors: errorsItem },
        setValue: setValueItem,
        reset: resetItem,
    } = useForm<CreateCmsSurveyItemRequestDTO | UpdateCmsSurveyItemRequestDTO>({
        resolver: zodResolver(isEdit ? (UpdateCmsSurveyItemRequestSchema as any) : (CreateCmsSurveyItemRequestSchema as any)),
        defaultValues: {
            ...defaultFormDataItem,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmitItem = handleSubmitItem(
        async (data) => {
            if (isEdit) {
                setIsSurveryItemUpdateModalOpen(true);
            } else {
                setIsSurveryItemCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
        }
    );


    const fetchSurveysData = async () => {
        let reqDTO: GetSurveysRequestDTO = {
            title: fixedFilters.keyword || '',
        };

        try {
            const response = await postGetSurveys(reqDTO, page - 1, pageSize);
            setSurveysList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchSurveysData();
    }, []);

    const fetchSurveysDataCopy = async (searchType = surveySearchTypeCopy, keyword = surveySearchCopy) => {
        let reqDTO: GetSurveysRequestDTO = {
            title: '',
        };

        if (keyword === null) {
            setSurveySearchTypeCopy(null);
        } else {
            reqDTO[searchType as keyof GetSurveysRequestDTO] = keyword;
        }

        try {
            const response = await postGetSurveys(reqDTO, pageCopy - 1, pageSizeCopy);
            setSurveysListCopy(response.content);
            setTotalRecordsCopy(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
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

            resetMain(response);

        } catch (error) {
            console.log('Error:', error);
        }
        setModal(true);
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
            console.log('Error:', error);
        }
    };

    const fetchSurveyItemDetail = async (surveyItemId: number) => {
        let reqDTO: SurveyItemRequestDTO = {
            surveyItemId: surveyItemId,
        };

        try {
            const response = await postGetSurveyItem(reqDTO);
            // setSelectedSurveyItem(response);
            // setUpdateSurveyItemRequest(response);
            setFormDataItem(response);

            resetItem(response);
            console.log('response', response);

        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateSurvey = async () => {
        // let reqDTO: UpdateSurveyRequestDTO = updateSurveyRequest;
        let reqDTO: UpdateSurveyRequestDTO = {
            surveyId: updateSurveyRequest.surveyId,
            title: updateSurveyRequest.title,
            postingStartDate: updateSurveyRequest.postingStartDate.split("T")[0],
            postingEndDate: updateSurveyRequest.postingEndDate.split("T")[0],
            activeFlag: updateSurveyRequest.activeFlag,
        };

        try {
            const response = await postUpdateSurvey(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const deleteSurvey = async () => {
        let reqDTO: DeleteSurveyRequestDTO = {
            surveyId: deleteSurveyId,
        };

        try {
            const response = await postDeleteSurvey(reqDTO);
            await fetchSurveysData();
            setIsDeleteModalOpen(false);
            setDeleteSurveyId(0);
                
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const deleteSurveyItem = async () => {
        let reqDTO: DeleteSurveyItemRequestDTO = {
            surveyId: selectedSurveys?.surveyId || 0,
            surveyItemId: deleteSurveyItemId,
        };

        try {
            const response = await postDeleteSurveyItem(reqDTO);
            await fetchSurveyItems(selectedSurveys?.surveyId || 0);
            setIsDeleteItemModalOpen(false);
            setDeleteSurveyItemId(0);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateSurveyItemOrderUp = async (surveyItemId: number) => {
        let reqDTO: SurveyItemRequestDTO = {
            surveyItemId: surveyItemId,
        };

        try {
            const response = await postUpdateSurveyItemOrderUp(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateSurveyItemOrderDown = async (surveyItemId: number) => {
        let reqDTO: SurveyItemRequestDTO = {
            surveyItemId: surveyItemId,
        };

        try {
            const response = await postUpdateSurveyItemOrderDown(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateSurveyItem = async () => {
        let reqDTO: UpdateSurveyItemRequestDTO = {
            surveyItemId: formDataItem.surveyItemId,
            respType: formDataItem.respType,
            // respTypeNm: formDataItem.respTypeNm,
            activeFlag: formDataItem.activeFlag,
            duplicateRespFlag: formDataItem.duplicateRespFlag,
            itemQuestion: formDataItem.itemQuestion,
            surveyId: formDataItem.surveyId,
            surveyItemOptionList: formDataItem.respType === 806 ? [] : formDataItem.surveyItemOptionList,
        };

        try {
            const response = await postUpdateSurveyItem(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const createSurvey = async () => {
        let reqDTO: CreateSurveyRequestDTO = {
            title: createSurveyRequest.title,
            postingStartDate: createSurveyRequest.postingStartDate.split('T')[0],
            postingEndDate: createSurveyRequest.postingEndDate.split('T')[0],
            activeFlag: createSurveyRequest.activeFlag,
            copiedSurveyId: createSurveyRequest.copiedSurveyId,
        };

        try {
            const response = await postCreateSurvey(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const createSurveyItem = async () => {
        let reqDTO: CreateSurveyItemRequestDTO = {
            respType: formDataItem.respType,
            // respTypeNm: formDataItem.respTypeNm,
            activeFlag: formDataItem.activeFlag,
            duplicateRespFlag: formDataItem.duplicateRespFlag,
            itemQuestion: formDataItem.itemQuestion,
            surveyId: formDataItem.surveyId,
            surveyItemOptionList: formDataItem.respType === 806 ? [] : formDataItem.surveyItemOptionList.map((item) => ({
                num: item.num,
                content: item.content,
                activeFlag: item.activeFlag,
                inputFlag: item.inputFlag,
            })),
        };

        try {
            const response = await postCreateSurveyItem(reqDTO);
        } catch (error) {
            console.log('Error:', error);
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
    };

    const handleCloseSurveyDetail = () => {
        setModal(false);
        setTimeout(() => {
            setSelectedSurveys(null);
            setUpdateSurveyRequest(defaultFormData);
            setCreateSurveyRequest(defaultFormData);
            setPageCopy(1);
            resetMain(defaultFormDataForValidation);
            setSurveySearchCopy('');
        }, 100);
    };

    const handleUpdateSurvey = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        await updateSurvey();
        await fetchSurveysData();

        handleCloseSurveyDetail();
        setIsLoading(false);
    };

    const handleClickCreateSurvey = async () => {
        await fetchSurveysDataCopy();
        setIsEdit(false);
        setCreateSurveyRequest(defaultFormData);

        resetMain(defaultFormDataForValidation);

        setModal(true);
    };

    const handleCreateSurvey = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        await createSurvey();
        await fetchSurveysData();

        handleCloseSurveyDetail();
        setIsLoading(false);
    };

    const handleCloseCreateSurvey = () => {
        setModal(false);
        setCreateSurveyRequest(defaultFormData);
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
        await fetchSurveyItems(selectedSurveys?.surveyId || 0);
    };

    const handleSurveyItemOrderDown = async (row: SurveyItems) => {
        await updateSurveyItemOrderDown(row.surveyItemId);
        await fetchSurveyItems(selectedSurveys?.surveyId || 0);
    };

    const handleClickSurveyItemDetail = async (row: SurveyItems) => {
        await fetchSurveyItemDetail(row.surveyItemId);
        // setSelectedSurveyItem(row);
        setIsEdit(true);
        setPopup(true);
    };

    const handleCloseSurveyItemDetail = () => {
        setPopup(false);
        setTimeout(() => {
            // setSelectedSurveyItem(null);
            setFormDataItem(defaultFormDataItem);
            resetItem(defaultFormDataItem);
        }, 100);
    };

    const handleUpdateSurveyItem = async () => {
        setIsSurveryItemUpdateModalOpen(false);
        setIsLoading(true);

        await updateSurveyItem();
        await fetchSurveyItems(selectedSurveys?.surveyId || 0);

        handleCloseSurveyItemDetail();
        setIsLoading(false);
    };

    const handleClickCreateSurveyItem = async () => {
        setFormDataItem({
            surveyId: selectedSurveys?.surveyId || 0,
            respType: 805,
            respTypeNm: respTypeList[805].respTypeNm,
            activeFlag: 'Y',
            duplicateRespFlag: 'N',
            itemQuestion: '',
            surveyItemOptionList: [
                {
                    num: 1,
                    content: '',
                    activeFlag: 'Y',
                    inputFlag: 'N'
                }
            ],
        });

        setIsEdit(false);
        setValueItem('surveyId', selectedSurveys?.surveyId || 0);
        setPopup(true);
    };

    const handleCloseCreateSurveyItem = () => {
        setPopup(false);
        setTimeout(() => {
            setFormDataItem(defaultFormDataItem);
        }, 100);
    };

    const handleCreateSurveyItem = async () => {
        setIsSurveryItemCreateModalOpen(false);
        setIsLoading(true);

        await createSurveyItem();
        await fetchSurveyItems(selectedSurveys?.surveyId || 0);

        handleCloseCreateSurveyItem();
        setIsLoading(false);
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
        if (modal) {
            fetchSurveysDataCopy();
        }
    }, [pageCopy]);

    useEffect(() => {
        if (selectedSurveys) {
            fetchSurveyItems(selectedSurveys?.surveyId || 0);
        }
    }, [pageItem]);

    const handleDateChange = (value: Date | string | null, field: string) => {
        if (!value) return;

        const parsedDate = new Date(value);
        if (isNaN(parsedDate.getTime())) return;

        const formattedDate = parsedDate.toISOString().replace(".000Z", "");

        let startDate = '';
        let endDate = '';

        if (isEdit) {
            startDate = updateSurveyRequest.postingStartDate.split('T')[0];
            endDate = updateSurveyRequest.postingEndDate.split('T')[0];
        } else {
            startDate = createSurveyRequest.postingStartDate.split('T')[0];
            endDate = createSurveyRequest.postingEndDate.split('T')[0];
        }

        if (field === 'postingStartDate' && new Date(formattedDate) > new Date(endDate)) {
            if (isEdit) {
                setUpdateSurveyRequest({ ...updateSurveyRequest,
                    postingStartDate: formattedDate.split('T')[0],
                    postingEndDate: '',
                });
            } else {
                setCreateSurveyRequest({ ...createSurveyRequest,
                    postingStartDate: formattedDate.split('T')[0],
                    postingEndDate: '',
                });
            }
            setValueMain('postingEndDate', '');
            setValueMain('postingStartDate', formattedDate.split('T')[0]);

        } else if (field === 'postingEndDate' && new Date(formattedDate) < new Date(startDate)) {
            if (isEdit) {
                setUpdateSurveyRequest({ 
                    ...updateSurveyRequest,
                    postingStartDate: '',
                    postingEndDate: formattedDate.split('T')[0],
                });
            } else {
                setCreateSurveyRequest({ 
                    ...createSurveyRequest,
                    postingStartDate: '',
                    postingEndDate: formattedDate.split('T')[0],
                });
            }
            setValueMain('postingStartDate', '');
            setValueMain('postingEndDate', formattedDate.split('T')[0]);

        } else {
            if (isEdit) {
                setUpdateSurveyRequest({ 
                    ...updateSurveyRequest,
                    [field]: formattedDate,
                });
            } else {
                setCreateSurveyRequest({ 
                    ...createSurveyRequest,
                    [field]: formattedDate,
                });
            }
            if (field === 'postingStartDate') {
                setValueMain('postingStartDate', formattedDate.split('T')[0]);
            } else if (field === 'postingEndDate') {
                setValueMain('postingEndDate', formattedDate.split('T')[0]);
            }
        }
    };
    
    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={() => handleClickCreateSurvey()} />}>
                    <TextFilter
                        label="설문 제목"
                        value={filters.keyword}
                        onChange={(value) => setFilters({ ...filters, keyword: value })}
                        placeholder="설문 제목 검색어 입력"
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[80rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseSurveyDetailItems} />
                                        <ModalTitle title="설문관리 상세" />
                                        <>
                                            <div className="pt-4">
                                                <FormField.Input
                                                    label="설문 제목"
                                                    id="programCode"
                                                    value={`${selectedSurveys?.title}`}
                                                    // placeholder="설문 제목"
                                                    readOnly
                                                    count={false}
                                                />

                                                <FormField.Input
                                                    label="게시 기간"
                                                    id="programCode"
                                                    value={`${selectedSurveys?.postingStartDate.split('T')[0]} ~ ${selectedSurveys?.postingEndDate.split('T')[0]}`}
                                                    // placeholder="게시 기간 표출"
                                                    readOnly
                                                    count={false}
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
                                                    {selectedSurveys?.activeFlag !== 'Y' && (
                                                        <UpdateFormButton type="button" text="설문추가" onClick={() => handleClickCreateSurveyItem()} disabled={false} />
                                                    )}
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
                                        
                                        <form onSubmit={onSubmitItem}>
                                            <FormField.Select
                                                label="설문 형식"
                                                name="respType"
                                                className="relative z-20"
                                                options={Object.entries(respTypeList).map(([key, value]) => ({ label: value.respTypeNm, value: key }))}
                                                value={formDataItem?.respType.toString()}
                                                onChange={(value) => {
                                                    // setUpdateSurveyItemRequest((prev) => ({ ...prev, respType: parseInt(value) }));
                                                    setFormDataItem((prev) => ({ ...prev, respType: parseInt(value) }));
                                                    setValueItem('respType', parseInt(value));
                                                    if (parseInt(value) === 805 && (formDataItem?.surveyItemOptionList === null || formDataItem?.surveyItemOptionList?.length === 0)) {
                                                        setFormDataItem((prev) => ({ ...prev, surveyItemOptionList: [
                                                            {
                                                                num: 1,
                                                                content: '',
                                                                activeFlag: 'Y',
                                                                inputFlag: 'N'
                                                            }
                                                        ] }));
                                                    }
                                                }}
                                                required
                                                error={errorsItem?.respType?.message}
                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
                                            />

                                            {formDataItem?.respType === 805 && (
                                                <FormField.Select
                                                    label="보기개수"
                                                    name="surveyItemOptionList"
                                                    options={Array.from({ length: 10 }, (_, i) => ({
                                                        value: i + 1,
                                                        label: `${i + 1}개`
                                                    }))}
                                                    required
                                                    value={formDataItem?.surveyItemOptionList?.length || 1}
                                                    onChange={(value) => {
                                                        const selectedValue = parseInt(value);
                                                        const currentLength = formDataItem?.surveyItemOptionList?.length || 0;

                                                        if (selectedValue <= currentLength) {
                                                            // 선택지 개수 줄이기
                                                            setFormDataItem((prev) => ({
                                                                ...prev,
                                                                surveyItemOptionList: prev.surveyItemOptionList.slice(0, selectedValue)
                                                            }));
                                                        } else {
                                                            // 선택지 개수 늘리기
                                                            const newOptions = Array.from(
                                                                { length: selectedValue - currentLength }, 
                                                                () => ({
                                                                    surveyItemId: formDataItem?.surveyItemId,
                                                                    num: currentLength + 1,
                                                                    content: '',
                                                                    activeFlag: 'Y',
                                                                    inputFlag: 'N'
                                                                })
                                                            );
                                                            setFormDataItem((prev) => ({
                                                                ...prev,
                                                                surveyItemOptionList: [
                                                                    ...(prev.surveyItemOptionList || []),
                                                                    ...newOptions
                                                                ]
                                                            }));
                                                        }
                                                    }}
                                                    readOnly={selectedSurveys?.activeFlag === 'Y'}
                                                />
                                            )}

                                            <FormField.Radio
                                                label="상태"
                                                name="activeFlag"
                                                options={[
                                                    { label: '사용', value: 'Y' },
                                                    { label: '미사용', value: 'N' },
                                                ]}
                                                value={formDataItem?.activeFlag as 'Y' | 'N'}
                                                onChange={(value: 'Y' | 'N') => {
                                                    setFormDataItem((prev) => {
                                                        if (!prev) return prev;
                                                        return {
                                                            ...prev,
                                                            activeFlag: value,
                                                        };
                                                    });
                                                    setValueItem('activeFlag', value);
                                                }}
                                                required
                                                className="text-nowrap"
                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
                                            />

                                            <FormField.Radio
                                                label="중복응답설정"
                                                name="duplicateRespFlag"
                                                options={[
                                                    { label: '사용', value: 'Y' },
                                                    { label: '미사용', value: 'N' },
                                                ]}
                                                value={formDataItem?.duplicateRespFlag as 'Y' | 'N'}
                                                onChange={(value: 'Y' | 'N') => {
                                                    setFormDataItem((prev) => {
                                                        if (!prev) return prev;
                                                        return {
                                                            ...prev,
                                                            duplicateRespFlag: value,
                                                        };
                                                    });
                                                }}
                                                required
                                                className="text-nowrap"
                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
                                            />

                                            <FormField.TextArea
                                                label="설문항목"
                                                id="description"
                                                value={formDataItem?.itemQuestion ?? ''}
                                                maxLength={100}
                                                onChange={(e) => {
                                                    setFormDataItem((prev) => {
                                                        if (!prev) return prev;
                                                        return {
                                                            ...prev,
                                                            itemQuestion: e.target.value,
                                                        };
                                                    });
                                                    setValueItem('itemQuestion', e.target.value);
                                                }}
                                                required
                                                error={errorsItem?.itemQuestion?.message}
                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
                                            />

                                            {formDataItem?.respType === 805 && (
                                                <>
                                                    <div className="mt-4 w-full">
                                                        <div className="flex w-full gap-4">
                                                            <div className="mt-1 w-[6.25em] shrink-0 font-medium">보기(선다형)</div>
                                                            <div className="flex w-full flex-col gap-4">
                                                                {formDataItem?.surveyItemOptionList
                                                                    ?.slice()
                                                                    .sort((a, b) => a.num - b.num)
                                                                    .map((item, index) => (
                                                                        <div key={index} className="flex flex-col gap-2">
                                                                            <hr className="my-4 w-full border-t border-gray-300" />
                                                                            <FormField.Input
                                                                                label={`보기-${index + 1}`}
                                                                                id={`optionContent-${index}`}
                                                                                value={item.content ?? ''}
                                                                                onChange={(e) => {
                                                                                        setFormDataItem((prev) => {
                                                                                        if (!prev) return prev;
                                                                                        return {
                                                                                            ...prev,
                                                                                            surveyItemOptionList:
                                                                                                prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                    idx === index ? { ...option, content: e.target.value } : option
                                                                                                ) ?? [],
                                                                                        };
                                                                                    });
                                                                                    setValueItem(`surveyItemOptionList.${index}.content`, e.target.value);
                                                                                }}
                                                                                required
                                                                                maxLength={100}
                                                                                placeholder="설문항목 입력"
                                                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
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
                                                                                    setFormDataItem((prev) => {
                                                                                        if (!prev) return prev;
                                                                                        return {
                                                                                            ...prev,
                                                                                            surveyItemOptionList:
                                                                                                prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                    idx === index ? { ...option, activeFlag: value } : option
                                                                                                ) ?? [],
                                                                                        };
                                                                                    });
                                                                                    setValueItem(`surveyItemOptionList.${index}.activeFlag`, value);
                                                                                }}
                                                                                required
                                                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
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
                                                                                    setFormDataItem((prev) => {
                                                                                        if (!prev) return prev;
                                                                                        return {
                                                                                            ...prev,
                                                                                            surveyItemOptionList:
                                                                                                prev.surveyItemOptionList?.map((option, idx) =>
                                                                                                    idx === index ? { ...option, inputFlag: value } : option
                                                                                                ) ?? [],
                                                                                        };
                                                                                    });
                                                                                    setValueItem(`surveyItemOptionList.${index}.inputFlag`, value);
                                                                                }}
                                                                                required
                                                                                readOnly={selectedSurveys?.activeFlag === 'Y'}
                                                                            />
                                                                        </div>
                                                                    ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton type="button" text="목록" onClick={() => handleCloseSurveyItemDetail()} />
                                                {isEdit && selectedSurveys?.activeFlag !== 'Y' && (
                                                    <UpdateFormButton type="submit" />
                                                )}
                                                {!isEdit && (
                                                    <CreateFormButton type="submit" />
                                                )}
                                            </div>
                                        </form>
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
                                            <form onSubmit={onSubmitMain}>
                                                <FormField.Input
                                                    label="설문 제목"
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
                                                        setValueMain('title', e.target.value);
                                                    }}
                                                    required
                                                    maxLength={100}
                                                    error={errorsMain?.title?.message}
                                                />

                                                <FormField.DatePickerPeriod
                                                    label="게시 기간"
                                                    startDate={isEdit ? updateSurveyRequest?.postingStartDate : createSurveyRequest?.postingStartDate}
                                                    endDate={isEdit ? updateSurveyRequest?.postingEndDate : createSurveyRequest?.postingEndDate}
                                                    onStartDateChange={(value) => handleDateChange(value, 'postingStartDate')}
                                                    onEndDateChange={(value) => handleDateChange(value, 'postingEndDate')}
                                                    required
                                                    error={[
                                                        errorsMain?.postingStartDate?.message ? errorsMain?.postingStartDate?.message : '',
                                                        errorsMain?.postingStartDate?.message ? ' ' : '',
                                                        errorsMain?.postingEndDate?.message ? errorsMain?.postingEndDate?.message : '',
                                                    ].filter(Boolean).join(' ')}
                                                />

                                                <FormField.Radio
                                                    label="활성화 여부"
                                                    name="activeFlag"
                                                    options={[
                                                        { label: '활성화', value: 'Y' },
                                                        { label: '비활성화', value: 'N' },
                                                    ]}
                                                    value={
                                                        isEdit
                                                            ? (updateSurveyRequest?.activeFlag as 'Y' | 'N' | undefined)
                                                            : (createSurveyRequest?.activeFlag as 'Y' | 'N' | undefined)
                                                    }
                                                    onChange={(value: 'Y' | 'N') => {
                                                        if (isEdit) {
                                                            setUpdateSurveyRequest((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        } else {
                                                            setCreateSurveyRequest((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        }
                                                        setValueMain('activeFlag', value);
                                                    }}
                                                    required
                                                    error={errorsMain?.activeFlag?.message}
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
                                                                    value={surveySearchTypeCopy || ''}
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
                                                        <UpdateFormButton type="submit" />
                                                    </div>
                                                ) : (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseCreateSurvey()} />
                                                        <CreateFormButton type="submit" />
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

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateSurvey} type="create" title="설문 등록" message="설문을 등록하시겠습니까?" />

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateSurvey} type="update" title="설문 수정" message="설문을 수정하시겠습니까?" />
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={deleteSurvey} type="delete" title="설문 삭제" message="설문을 삭제하시겠습니까?" />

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
            <CheckModal isOpen={isDeleteItemModalOpen} onClose={() => setIsDeleteItemModalOpen(false)} onConfirm={deleteSurveyItem} type="delete" title="설문항목 삭제" message="설문항목을 삭제하시겠습니까?" />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default ServeyManagerListTable;
