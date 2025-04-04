'use client';

import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { TechCates, GetTechCateDetailResponse, MainCates, GetMainCateDetailResponse, SubCates, GetSubCateDetailResponse } from '@/types/advisorySystem/types';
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
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton, EditButton, DeleteButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';
import LoadingDialog from '@/components/common/form/Loading';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    CreateMainCateSchema,
    CreateMainCateType,
    CreateSubCateSchema,
    CreateSubCateType,
    CreateTechCateSchema,
    CreateTechCateType,
    UpdateMainCateSchema,
    UpdateMainCateType,
    UpdateSubCateSchema,
    UpdateSubCateType,
    UpdateTechCateSchema,
    UpdateTechCateType,
} from '@/types/apps/ict-advisory-system/technology-classify-manager/schema';

const defaultFilters = {
    keyword: '',
};

let fixedFilters = defaultFilters;

const defaultCreateCodeRequest = {
    codeNameKr: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    activeFlag: 'Y',
    copyTechCateId: 0,
};

const defaultUpdateCodeRequest = {
    codeId: 0,
    codeNameKr: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    activeFlag: 'Y',
    copyTechCateId: 0,
};

const defaultCodeRequestMainCate = {
    codeNameKr: '',
    activeFlag: 'Y',
};

const defaultCodeRequestSubCate = {
    codeNameKr: '',
    activeFlag: 'Y',
};

const TechnologyClassifyManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [techCatesList, setTechCatesList] = useState<TechCates[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedCode, setSelectedCode] = useState<TechCates | null>(null);
    const [selectedCodeDetail, setSelectedCodeDetail] = useState<GetTechCateDetailResponse | null>(null);
    const [updateCodeRequest, setUpdateCodeRequest] = useState<UpdateTechCateDetailRequestDTO>(defaultUpdateCodeRequest);
    const [createCodeRequest, setCreateCodeRequest] = useState<CreateTechCateDetailRequestDTO>(defaultCreateCodeRequest);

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
    const [createCodeRequestMainCate, setCreateCodeRequestMainCate] = useState<CreateMainCateRequestDTO | null>(defaultCodeRequestMainCate);

    const [pageSubCate, setPageSubCate] = useState(1);
    const PAGE_SIZES_SUB_CATE = [10, 20, 30, 50, 100];
    const [pageSizeSubCate, setPageSizeSubCate] = useState(PAGE_SIZES_SUB_CATE[0]);
    const [subCateList, setSubCateList] = useState<SubCates[]>([]);
    const [totalRecordsSubCate, setTotalRecordsSubCate] = useState(0);
    const [selectedCodeSubCate, setSelectedCodeSubCate] = useState<SubCates | null>(null);
    const [selectedCodeDetailSubCate, setSelectedCodeDetailSubCate] = useState<GetSubCateDetailResponse | null>(null);
    const [updateCodeRequestSubCate, setUpdateCodeRequestSubCate] = useState<UpdateSubCateRequestDTO | null>(null);
    const [createCodeRequestSubCate, setCreateCodeRequestSubCate] = useState<CreateSubCateRequestDTO | null>(defaultCodeRequestSubCate);

    const [modal, setModal] = useState(false); // 기술분류 수정/등록
    const [modal1, setModal1] = useState(false); // 대분류 상세
    const [modal2, setModal2] = useState(false); // 대분류 관리
    const [popup, setPopup] = useState(false); // 기술분류 등록
    const [popup1, setPopup1] = useState(false); // 대분류 등록
    const [isEdit, setIsEdit] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isRegisterLargeClassificationModalOpen, setIsRegisterLargeClassificationModalOpen] = useState(false);
    const [isUpdateLargeClassificationModalOpen, setIsUpdateLargeClassificationModalOpen] = useState(false);
    const [isRegisterMiddleClassificationModalOpen, setIsRegisterMiddleClassificationModalOpen] = useState(false);
    const [isUpdateMiddleClassificationModalOpen, setIsUpdateMiddleClassificationModalOpen] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const {
        postGetTechCates,
        postGetTechCateDetail,
        postUpdateTechCate,
        postCreateTechCate,
        postDeleteTechCate,
        postGetMainCates,
        postUpdateMainCateDisplayOrder,
        postGetMainCate,
        postUpdateMainCate,
        postCreateMainCate,
        postDeleteMainCate,
        postGetSubCates,
        postGetSubCate,
        postUpdateSubCate,
        postCreateSubCate,
        postDeleteSubCate,
    } = useApiAdvisorySystem();

    const cols = [{ accessor: 'CODE_NAME_KR', title: '기술분류명' }];

    const [techCatesSearch, setTechCatesSearch] = useState<string>('');
    const [techCatesSearchType, setTechCatesSearchType] = useState<string | null>(cols[0].accessor);
    const [techCatesSearchCopy, setTechCatesSearchCopy] = useState<string>('');
    const [techCatesSearchTypeCopy, setTechCatesSearchTypeCopy] = useState<string | null>(cols[0].accessor);

    const [isTechCateDeleteModalOpen, setIsTechCateDeleteModalOpen] = useState(false);
    const [isMainCateDeleteModalOpen, setIsMainCateDeleteModalOpen] = useState(false);
    const [isSubCateDeleteModalOpen, setIsSubCateDeleteModalOpen] = useState(false);
    const [deleteCodeId, setDeleteCodeId] = useState<number>(0);

    //TechCate
    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateTechCateType | CreateTechCateType>({
        resolver: zodResolver(isEdit ? (UpdateTechCateSchema as any) : CreateTechCateSchema),
        defaultValues: {
            ...defaultCreateCodeRequest,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log(errors);
        }
    );

    //MainCate
    const {
        handleSubmit: handleSubmitMainCate,
        formState: { errors: errorsMainCate },
        setValue: setValueMainCate,
        reset: resetMainCate,
    } = useForm<UpdateMainCateType | CreateMainCateType>({
        resolver: zodResolver(isEdit ? (UpdateMainCateSchema as any) : CreateMainCateSchema),
        defaultValues: {
            ...createCodeRequestMainCate,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmitMainCate = handleSubmitMainCate(
        async (data) => {
            if (isEdit) {
                setIsUpdateLargeClassificationModalOpen(true);
            } else {
                setIsRegisterLargeClassificationModalOpen(true);
            }
        },
        (errors) => {
            console.log(errors);
        }
    );

    //SubCate
    const {
        handleSubmit: handleSubmitSubCate,
        formState: { errors: errorsSubCate },
        setValue: setValueSubCate,
        reset: resetSubCate,
    } = useForm<UpdateSubCateType | CreateSubCateType>({
        resolver: zodResolver(isEdit ? (UpdateSubCateSchema as any) : CreateSubCateSchema),
        defaultValues: {
            ...createCodeRequestSubCate,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmitSubCate = handleSubmitSubCate(
        async (data) => {
            if (isEdit) {
                setIsUpdateMiddleClassificationModalOpen(true);
            } else {
                setIsRegisterMiddleClassificationModalOpen(true);
            }
        },
        (errors) => {
            console.log(errors);
        }
    );

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'codeNameKr',
            title: <div style={{ textAlign: 'center' }}>기술분류명</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => (
                <UnderlineButton
                    onClick={() => handleClickCodeCateManage(row)}
                    text={row.codeNameKr as ReactNode}
                    className="cursor-pointer whitespace-pre-wrap break-keep text-blue-500 underline hover:text-blue-700"
                />
            ),
        },
        {
            accessor: 'startDate',
            title: '시작일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.startDate.split('T')[0]}</div>,
        },
        {
            accessor: 'endDate',
            title: '종료일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.endDate.split('T')[0]}</div>,
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'manager',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        onClick={() => {
                            setDeleteCodeId(row.codeId);
                            setIsTechCateDeleteModalOpen(true);
                        }}
                        text="삭제"
                    />
                    <EditButton onClick={() => handleClickDetail(row)} text="수정" />
                </div>
            ),
        },
    ];

    const columns2 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'codeNameKr',
            title: <div style={{ textAlign: 'center' }}>기술분류명</div>,
            width: 250,
            textAlign: 'left',
            render: (row) => <div className="text-left">{row.codeNameKr}</div>,
        },
        {
            accessor: 'startDate',
            title: '시작일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.startDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'endDate',
            title: '종료일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.endDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'activeFlag',
            title: '복사 적용',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <label className="tta-radio -mt-3">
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
                        <span className="tta-radio--checkmark"></span>
                    </label>
                </div>
            ),
        },
    ];

    const columns3 = [
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'codeNameKr',
            title: <div style={{ textAlign: 'center' }}>대분류명</div>,
            width: 300,
            textAlign: 'left',
            render: (row) => (
                <UnderlineButton
                    onClick={() => handleClickMainCateManage(row)}
                    text={row.codeNameKr as ReactNode}
                    className="cursor-pointer whitespace-pre-wrap break-keep text-blue-500 underline hover:text-blue-700"
                />
            ),
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'changeOrder',
            title: '표출 순서 변경',
            width: 200,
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
        {
            accessor: 'management',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        onClick={() => {
                            setDeleteCodeId(row.codeId);
                            setIsMainCateDeleteModalOpen(true);
                        }}
                        text="삭제"
                    />
                    <EditButton onClick={() => handleClickMainCateDetail(row)} text="수정" />
                </div>
            ),
        },
    ];

    const columns4 = [
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'codeNameKr',
            title: <div style={{ textAlign: 'center' }}>중분류명</div>,
            width: 300,
            textAlign: 'left',
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'changeOrder',
            title: '표출 순서 변경',
            width: 200,
            textAlign: 'center',
            render: (row) =>
                row && (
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
        {
            accessor: 'management',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        onClick={() => {
                            setDeleteCodeId(row.codeId);
                            setIsSubCateDeleteModalOpen(true);
                        }}
                        text="삭제"
                    />
                    <EditButton onClick={() => handleClickSubCateDetail(row)} text="수정" />
                </div>
            ),
        },
    ];

    const fetchTechCatesData = async () => {
        let reqDTO: GetTechCatesRequestDTO = {
            searchType: 'CODE_NAME_KR',
            keyword: fixedFilters.keyword ? fixedFilters.keyword : '',
        };

        try {
            const response = await postGetTechCates(reqDTO, page - 1, pageSize);
            setTechCatesList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchTechCatesData();
    }, []);
    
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
            console.log('Error:', error);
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
            reset({
                codeId: codeId,
                codeNameKr: response.codeNameKr,
                startDate: response.startDate.split('T')[0],
                endDate: response.endDate.split('T')[0],
                activeFlag: response.activeFlag,
            });
            setModal(true);
        } catch (error) {
            console.log('Error:', error);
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
            console.log('Error:', error);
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
            setPopup(true);
        } catch (error) {
            console.log('Error:', error);
            setPopup(true);
        }
    };

    const fetchSubCateData = async (mainCateCodeId: number) => {
        let reqDTO: GetSubCatesRequestDTO = {
            mainCateCodeId: mainCateCodeId,
        };
        console.log(reqDTO);

        try {
            const response = await postGetSubCates(reqDTO, pageSubCate - 1, pageSizeSubCate);
            setSubCateList(response.content);
            console.log(response.content);
            setTotalRecordsSubCate(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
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
            resetSubCate({
                codeId: response.codeId,
                codeNameKr: response.codeNameKr,
                activeFlag: response.activeFlag,
            });
            setPopup1(true);
        } catch (error) {
            console.log('Error:', error);
            setPopup1(true);
        }
    };

    const UpdateTechCateData = async () => {
        let reqDTO: UpdateTechCateDetailRequestDTO = updateCodeRequest;

        try {
            const response = await postUpdateTechCate(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const UpdateMainCateDisplayOrderData = async (codeId: number, direction: string, type: string) => {
        let reqDTO: UpdateMainCateDisplayOrderRequestDTO = {
            codeId: codeId,
            direction: direction,
            type: type,
        };

        try {
            const response = await postUpdateMainCateDisplayOrder(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const UpdateMainCateData = async () => {
        let reqDTO: UpdateMainCateRequestDTO = updateCodeRequestMainCate;

        try {
            const response = await postUpdateMainCate(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const UpdateSubCateData = async () => {
        let reqDTO: UpdateSubCateRequestDTO = updateCodeRequestSubCate;

        try {
            const response = await postUpdateSubCate(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const CreateTechCateData = async () => {
        let reqDTO: CreateTechCateDetailRequestDTO = createCodeRequest;
        console.log(reqDTO);

        try {
            const response = await postCreateTechCate(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleDeleteTechCate = async () => {
        if (deleteCodeId) {
            await postDeleteTechCate({ codeId: deleteCodeId });
            await fetchTechCatesData();
            setIsTechCateDeleteModalOpen(false);
            setDeleteCodeId(0);
        }
    };

    const CreateMainCateData = async () => {
        let reqDTO: CreateMainCateRequestDTO = createCodeRequestMainCate;

        try {
            const response = await postCreateMainCate(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleDeleteMainCate = async () => {
        if (deleteCodeId) {
            await postDeleteMainCate({ codeId: deleteCodeId });
            await fetchMainCateData(selectedCode?.codeId);
            setIsMainCateDeleteModalOpen(false);
            setDeleteCodeId(0);
        }
    };

    const CreateSubCateData = async () => {
        let reqDTO: CreateSubCateRequestDTO = createCodeRequestSubCate;

        try {
            const response = await postCreateSubCate(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleDeleteSubCate = async () => {
        if (deleteCodeId) {
            await postDeleteSubCate({ codeId: deleteCodeId });
            await fetchSubCateData(selectedCodeMainCate?.codeId);
            setIsSubCateDeleteModalOpen(false);
            setDeleteCodeId(0);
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
    };

    const handleCloseDetail = () => {
        setModal(false);
        setSelectedCode(null);
        setSelectedCodeDetail(null);
        setUpdateCodeRequest(defaultUpdateCodeRequest);
        // setIsEdit(false);
        reset();
    };

    const handleUpdateTechCate = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        await UpdateTechCateData();
        await fetchTechCatesData();

        handleCloseDetail();
        setIsLoading(false);
    };

    const handleClickCreate = () => {
        setIsEdit(false);
        setCreateCodeRequest(defaultCreateCodeRequest);
        fetchTechCatesDataCopy();
        setModal(true);
        reset(defaultCreateCodeRequest);
    };

    const handleCloseCreate = () => {
        setModal(false);
        setIsEdit(false);
        setUpdateCodeRequest(defaultUpdateCodeRequest);
        setTechCatesSearchCopy('');
        setTechCatesListCopy([]);
        reset();
    };

    const handleCreateTechCate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        await CreateTechCateData();
        await fetchTechCatesData();

        handleCloseCreate();
        setIsLoading(false);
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

    const handleChangeOrder = async (rowData: MainCates, direction: string, type: string = 'main') => {
        await UpdateMainCateDisplayOrderData(rowData.codeId, direction, type);
        await fetchMainCateData(rowData.techCateCodeId);
    };

    const handleClickMainCateDetail = (rowData: MainCates) => {
        setSelectedCodeMainCate(rowData);
        resetMainCate(rowData);
        fetchMainCateDetailData(rowData.codeId);
        setIsEdit(true);
        // setPopup(true);
    };

    const handleCloseMainCateDetail = () => {
        setPopup(false);
        // setIsEdit(false);
        setSelectedCodeMainCate(null);
        setSelectedCodeDetailMainCate(null);
        setUpdateCodeRequestMainCate(null);
        resetMainCate(defaultCodeRequestMainCate);
    };

    const handleUpdateMainCate = async () => {
        setIsUpdateLargeClassificationModalOpen(false);
        setIsLoading(true);

        await UpdateMainCateData();
        await fetchMainCateData(selectedCode?.codeId);

        handleCloseMainCateDetail();
        setIsLoading(false);
    };

    const handleClickCreateMainCate = () => {
        setIsEdit(false);
        setCreateCodeRequestMainCate({
            techCateCodeId: selectedCode?.codeId,
            codeNameKr: '',
            activeFlag: 'Y',
        });
        resetMainCate({
            techCateCodeId: selectedCode?.codeId,
            codeNameKr: '',
            activeFlag: 'Y',
        });
        setPopup(true);
    };

    const handleCloseCreateMainCate = () => {
        // setIsEdit(false);
        setPopup(false);
        setCreateCodeRequestMainCate(null);
        resetMainCate(defaultCodeRequestMainCate);
    };

    const handleClickMainCateManage = (rowData: MainCates) => {
        setSelectedCodeMainCate(rowData);
        resetMainCate(rowData);
        fetchSubCateData(rowData.codeId);
        setModal2(true);
    };

    const handleCloseMainCateManage = () => {
        setModal2(false);
        setSelectedCodeMainCate(null);
        resetMainCate(defaultCodeRequestMainCate);
        setSubCateList([]);
    };

    const handleCreateMainCate = async () => {
        setIsRegisterLargeClassificationModalOpen(false);
        setIsLoading(true);

        await CreateMainCateData();
        await fetchMainCateData(selectedCode?.codeId);

        handleCloseCreateMainCate();
        setIsLoading(false);
    };

    const handleChangeOrderSubCate = async (rowData: SubCates, direction: string, type: string = 'sub') => {
        await UpdateMainCateDisplayOrderData(rowData.codeId, direction, type);
        await fetchSubCateData(rowData.mainCateCodeId);
    };

    const handleClickSubCateDetail = (rowData: SubCates) => {
        setSelectedCodeSubCate(rowData);
        fetchSubCateDetailData(rowData.codeId);
        setIsEdit(true);
        // setPopup1(true);
    };

    const handleCloseSubCateDetail = () => {
        setPopup1(false);
        // setIsEdit(false);
        setSelectedCodeSubCate(null);
        setSelectedCodeDetailSubCate(null);
        setUpdateCodeRequestSubCate(null);
        resetSubCate(defaultCodeRequestSubCate);
    };

    const handleUpdateSubCate = async () => {
        setIsUpdateMiddleClassificationModalOpen(false);
        setIsLoading(true);

        await UpdateSubCateData();
        await fetchSubCateData(selectedCodeMainCate?.codeId);

        handleCloseSubCateDetail();
        setIsLoading(false);
    };

    const handleClickCreateSubCate = () => {
        setIsEdit(false);
        setCreateCodeRequestSubCate({
            mainCateCodeId: selectedCodeMainCate?.codeId,
            codeNameKr: '',
            activeFlag: 'Y',
        });
        resetSubCate({
            mainCateCodeId: selectedCodeMainCate?.codeId,
            codeNameKr: '',
            activeFlag: 'Y',
        });
        setPopup1(true);
    };

    const handleCloseCreateSubCate = () => {
        // setIsEdit(false);
        setPopup1(false);
        setCreateCodeRequestSubCate(null);
        resetSubCate(defaultCodeRequestSubCate);
    };

    const handleCreateSubCate = async () => {
        setIsRegisterMiddleClassificationModalOpen(false);
        setIsLoading(true);

        await CreateSubCateData();
        await fetchSubCateData(selectedCodeMainCate?.codeId);

        handleCloseCreateSubCate();
        setIsLoading(false);
    };

    const handleDateChange = (value: Date | string | null, field: string) => {
        if (!value) return;

        const parsedDate = new Date(value);
        if (isNaN(parsedDate.getTime())) return;

        // const formattedDate = parsedDate.toISOString().replace('.000Z', '');
        const formattedDate = parsedDate.toISOString().split('T')[0];

        let startDate = '';
        let endDate = '';

        if (isEdit) {
            startDate = updateCodeRequest?.startDate.split('T')[0] || '';
            endDate = updateCodeRequest?.endDate.split('T')[0] || '';
        } else {
            startDate = createCodeRequest?.startDate.split('T')[0] || '';
            endDate = createCodeRequest?.endDate.split('T')[0] || '';
        }

        console.log('startDate', new Date(startDate));
        console.log('endDate', new Date(endDate));
        console.log('formattedDate', new Date(formattedDate));

        if (field === 'startDate' && new Date(formattedDate) > new Date(endDate)) {
            if (isEdit) {
                setUpdateCodeRequest({
                    ...updateCodeRequest,
                    startDate: formattedDate.split('T')[0],
                    endDate: '',
                });
            } else {
                setCreateCodeRequest({
                    ...createCodeRequest,
                    startDate: formattedDate.split('T')[0],
                    endDate: '',
                });
            }
            setValue('endDate', '');
            setValue('startDate', formattedDate.split('T')[0]);
        } else if (field === 'endDate' && new Date(formattedDate) < new Date(startDate)) {
            if (isEdit) {
                setUpdateCodeRequest({
                    ...updateCodeRequest,
                    startDate: '',
                    endDate: formattedDate.split('T')[0],
                });
            } else {
                setCreateCodeRequest({
                    ...createCodeRequest,
                    startDate: '',
                    endDate: formattedDate.split('T')[0],
                });
            }
            setValue('startDate', '');
            setValue('endDate', formattedDate.split('T')[0]);
        } else {
            if (isEdit) {
                setUpdateCodeRequest({
                    ...updateCodeRequest,
                    [field]: formattedDate.split('T')[0],
                });
            } else {
                setCreateCodeRequest({
                    ...createCodeRequest,
                    [field]: formattedDate.split('T')[0],
                });
            }
            if (field === 'startDate') {
                setValue('startDate', formattedDate.split('T')[0]);
            } else if (field === 'endDate') {
                setValue('endDate', formattedDate.split('T')[0]);
            }
        }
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
        if (modal) {
            fetchTechCatesDataCopy();
        }
    }, [pageCopy]);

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
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={() => handleClickCreate()} />}>
                    <TextFilter
                        label="기술분류명"
                        value={filters.keyword}
                        onChange={(value) => setFilters({ ...filters, keyword: value })}
                        placeholder="기술분류명 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={techCatesList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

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
                                        <form onSubmit={onSubmit}>
                                            <div className="pt-4">
                                                {/* <h1 className="mb-4 text-center text-2xl font-bold">기술분류 관리</h1> */}
                                                <div>
                                                    <FormField.Input
                                                        label="기술분류명"
                                                        id="codeNameKr"
                                                        value={isEdit ? updateCodeRequest?.codeNameKr ?? '' : createCodeRequest?.codeNameKr ?? ''}
                                                        onChange={(e) => {
                                                            if (isEdit) {
                                                                if (updateCodeRequest) {
                                                                    setUpdateCodeRequest({
                                                                        ...updateCodeRequest,
                                                                        codeNameKr: e.target.value,
                                                                    });
                                                                    setValue('codeNameKr', e.target.value);
                                                                }
                                                            } else {
                                                                if (createCodeRequest) {
                                                                    setCreateCodeRequest({
                                                                        ...createCodeRequest,
                                                                        codeNameKr: e.target.value,
                                                                    });
                                                                    setValue('codeNameKr', e.target.value);
                                                                }
                                                            }
                                                        }}
                                                        required
                                                        maxLength={100}
                                                        error={errors?.codeNameKr?.message}
                                                    />

                                                    <FormField.DatePickerPeriod
                                                        label="게시 기간"
                                                        startDate={isEdit ? updateCodeRequest?.startDate ?? '' : createCodeRequest?.startDate ?? ''}
                                                        endDate={isEdit ? updateCodeRequest?.endDate ?? '' : createCodeRequest?.endDate ?? ''}
                                                        onStartDateChange={(value) => handleDateChange(value, 'startDate')}
                                                        onEndDateChange={(value) => handleDateChange(value, 'endDate')}
                                                        required
                                                        error={[
                                                            errors.startDate?.message ? errors.startDate?.message : '',
                                                            errors.startDate?.message ? ' ' : '',
                                                            errors.endDate?.message ? errors.endDate?.message : '',
                                                        ].filter(Boolean).join(' ')}
                                                    />

                                                    <FormField.Radio
                                                        label="활성화 여부"
                                                        name="activeFlag"
                                                        options={[
                                                            { label: '활성화', value: 'Y' },
                                                            { label: '비활성화', value: 'N' },
                                                        ]}
                                                        value={isEdit ? (updateCodeRequest?.activeFlag as 'Y' | 'N') : (createCodeRequest?.activeFlag as 'Y' | 'N')}
                                                        onChange={(value) => {
                                                            if (isEdit) {
                                                                setUpdateCodeRequest((prev) => ({
                                                                    ...prev!,
                                                                    activeFlag: value,
                                                                }));
                                                            } else {
                                                                setCreateCodeRequest((prev) => ({
                                                                    ...prev!,
                                                                    activeFlag: value,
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
                                                                <div className="w-full">
                                                                    <DataTableWrapper
                                                                        className="w-full"
                                                                        columns={columns2}
                                                                        data={techCatesListCopy}
                                                                        totalRecords={totalRecordsCopy}
                                                                        pageSize={pageSizeCopy}
                                                                        page={pageCopy}
                                                                        onPageChange={(newPage) => setPageCopy(newPage)}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {isEdit ? (
                                                        <div className="mt-4 flex items-center justify-end gap-2">
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseDetail()} />
                                                            <UpdateFormButton type="submit" text="수정" />
                                                        </div>
                                                    ) : (
                                                        <div className="mt-4 flex items-center justify-end gap-2">
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseCreate()} />
                                                            <CreateFormButton type="submit" text="등록" />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </form>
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
                                            <div className="pt-4">
                                                {/* <h1 className="mb-4 text-center text-2xl font-bold">기술분류 관리</h1> */}
                                                <FormField.Input label="기술분류명" id="place" value={selectedCode?.codeNameKr} maxLength={100} placeholder="" readOnly count={false} />
                                                <FormField.Input
                                                    label="게시 기간"
                                                    id="programCode"
                                                    value={`${selectedCode?.startDate.split('T')[0]} ~ ${selectedCode?.endDate.split('T')[0]}`}
                                                    maxLength={100}
                                                    placeholder=""
                                                    readOnly
                                                    count={false}
                                                />

                                                <DataTableWrapper
                                                    columns={columns3}
                                                    data={mainCateList}
                                                    totalRecords={totalRecordsMainCate}
                                                    pageSize={pageSizeMainCate}
                                                    page={pageMainCate}
                                                    onPageChange={(newPage) => setPageMainCate(newPage)}
                                                />
                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" text="목록" onClick={() => handleCloseCodeCateManage()} />
                                                    <CreateFormButton type="button" text="대분류 등록" onClick={handleClickCreateMainCate} />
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
                                        <>
                                            <div className="pt-4">
                                                <FormField.Input label="대분류명" id="place" value={`${selectedCodeMainCate?.codeNameKr}`} maxLength={100} placeholder="대분류명" readOnly />
                                                <DataTableWrapper
                                                    columns={columns4}
                                                    data={subCateList}
                                                    totalRecords={totalRecordsSubCate}
                                                    pageSize={pageSizeSubCate}
                                                    page={pageSubCate}
                                                    onPageChange={(newPage) => setPageSubCate(newPage)}
                                                />

                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" text="목록" onClick={() => handleCloseMainCateManage()} />
                                                    <CreateFormButton type="button" text="중분류 등록" onClick={handleClickCreateSubCate} />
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

                                        <form onSubmit={onSubmitMainCate}>
                                            <div className="pt-4">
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
                                                                setValueMainCate('codeNameKr', e.target.value);
                                                            }
                                                        } else {
                                                            if (createCodeRequestMainCate) {
                                                                setCreateCodeRequestMainCate({
                                                                    ...createCodeRequestMainCate,
                                                                    codeNameKr: e.target.value,
                                                                });
                                                                setValueMainCate('codeNameKr', e.target.value);
                                                            }
                                                        }
                                                    }}
                                                    required
                                                    maxLength={100}
                                                    placeholder="대분류명"
                                                    error={errorsMainCate?.codeNameKr?.message}
                                                />

                                                <FormField.Radio
                                                    label="활성화 여부"
                                                    name="activeFlag"
                                                    required
                                                    options={[
                                                        { label: '활성화', value: 'Y' },
                                                        { label: '비활성화', value: 'N' },
                                                    ]}
                                                    value={isEdit ? (updateCodeRequestMainCate?.activeFlag as 'Y' | 'N') : (createCodeRequestMainCate?.activeFlag as 'Y' | 'N')}
                                                    onChange={(value) => {
                                                        if (isEdit) {
                                                            setUpdateCodeRequestMainCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        } else {
                                                            setCreateCodeRequestMainCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        }
                                                    }}
                                                    required
                                                />

                                                {isEdit ? (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseMainCateDetail()} />
                                                        <UpdateFormButton type="submit" text="수정" />
                                                    </div>
                                                ) : (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseCreateMainCate()} />
                                                        <CreateFormButton type="submit" text="등록" />
                                                    </div>
                                                )}
                                            </div>
                                        </form>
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
                                        <form onSubmit={onSubmitSubCate}>
                                            <div className="pt-4">
                                                <FormField.Input
                                                    label="중분류명"
                                                    id="subCateName"
                                                    value={isEdit ? updateCodeRequestSubCate?.codeNameKr ?? '' : createCodeRequestSubCate?.codeNameKr ?? ''}
                                                    onChange={(e) => {
                                                        if (isEdit) {
                                                            if (updateCodeRequestSubCate) {
                                                                setUpdateCodeRequestSubCate((prev) => ({
                                                                    ...prev!,
                                                                    codeNameKr: e.target.value,
                                                                }));
                                                                setValueSubCate('codeNameKr', e.target.value);
                                                            }
                                                        } else {
                                                            if (createCodeRequestSubCate) {
                                                                setCreateCodeRequestSubCate((prev) => ({
                                                                    ...prev!,
                                                                    codeNameKr: e.target.value,
                                                                }));
                                                                setValueSubCate('codeNameKr', e.target.value);
                                                            }
                                                        }
                                                    }}
                                                    required
                                                    maxLength={100}
                                                    error={errorsSubCate?.codeNameKr?.message}
                                                />

                                                <FormField.Radio
                                                    label="활성화 여부"
                                                    name="activeFlag"
                                                    options={[
                                                        { label: '활성화', value: 'Y' },
                                                        { label: '비활성화', value: 'N' },
                                                    ]}
                                                    value={isEdit ? (updateCodeRequestSubCate?.activeFlag as 'Y' | 'N') : (createCodeRequestSubCate?.activeFlag as 'Y' | 'N')}
                                                    onChange={(value) => {
                                                        if (isEdit) {
                                                            setUpdateCodeRequestSubCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        } else {
                                                            setCreateCodeRequestSubCate((prev) => ({
                                                                ...prev!,
                                                                activeFlag: value,
                                                            }));
                                                        }
                                                    }}
                                                    required
                                                />
                                                
                                                {isEdit ? (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseSubCateDetail()} />
                                                        <UpdateFormButton type="submit" text="수정" />
                                                    </div>
                                                ) : (
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseCreateSubCate()} />
                                                        <CreateFormButton type="submit" text="등록" />
                                                    </div>
                                                )}
                                            </div>
                                        </form>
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
                onConfirm={handleCreateTechCate}
                type="create"
                title="기술분류 등록"
                message="기술분류 등록을 하시겠습니까?"
            />

            <CheckModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                onConfirm={handleUpdateTechCate}
                type="update"
                title="기술분류 수정"
                message="기술분류 수정을 하시겠습니까?"
            />

            <CheckModal
                isOpen={isTechCateDeleteModalOpen}
                onClose={() => setIsTechCateDeleteModalOpen(false)}
                onConfirm={handleDeleteTechCate}
                type="delete"
                title="기술분류 삭제"
                message="기술분류를 삭제하시겠습니까?"
            />

            <CheckModal
                isOpen={isRegisterLargeClassificationModalOpen}
                onClose={() => setIsRegisterLargeClassificationModalOpen(false)}
                onConfirm={handleCreateMainCate}
                type="create"
                title="대분류명 등록"
                message="대분류명을 등록하시겠습니까?"
            />

            <CheckModal
                isOpen={isUpdateLargeClassificationModalOpen}
                onClose={() => setIsUpdateLargeClassificationModalOpen(false)}
                onConfirm={handleUpdateMainCate}
                type="update"
                title="대분류명 수정"
                message="대분류명을 수정하시겠습니까?"
            />

            <CheckModal
                isOpen={isMainCateDeleteModalOpen}
                onClose={() => setIsMainCateDeleteModalOpen(false)}
                onConfirm={handleDeleteMainCate}
                type="delete"
                title="대분류명 삭제"
                message="대분류명을 삭제하시겠습니까?"
            />

            <CheckModal
                isOpen={isRegisterMiddleClassificationModalOpen}
                onClose={() => setIsRegisterMiddleClassificationModalOpen(false)}
                onConfirm={handleCreateSubCate}
                type="create"
                title="중분류명 등록"
                message="중분류명을 등록하시겠습니까?"
            />

            <CheckModal
                isOpen={isUpdateMiddleClassificationModalOpen}
                onClose={() => setIsUpdateMiddleClassificationModalOpen(false)}
                onConfirm={handleUpdateSubCate}
                type="update"
                title="중분류명 수정"
                message="중분류명을 수정하시겠습니까?"
            />

            <CheckModal
                isOpen={isSubCateDeleteModalOpen}
                onClose={() => setIsSubCateDeleteModalOpen(false)}
                onConfirm={handleDeleteSubCate}
                type="delete"
                title="중분류명 삭제"
                message="대분류명을 삭제하시겠습니까?"
            />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default TechnologyClassifyManagerListTable;
