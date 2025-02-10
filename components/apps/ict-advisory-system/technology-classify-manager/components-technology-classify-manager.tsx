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
    GetSubCateDetailResponse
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
    CreateSubCateRequestDTO
} from '@/types/advisorySystem/parameters';


const TechnologyClassifyManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [techCatesList, setTechCatesList] = useState<GetTechCatesResponse>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedCode, setSelectedCode] = useState<TechCates | null>(null);
    const [selectedCodeDetail, setSelectedCodeDetail] = useState<GetTechCateDetailResponse | null>(null);
    const [updateCodeRequest, setUpdateCodeRequest] = useState<UpdateTechCateDetailRequestDTO | null>(null);
    const [createCodeRequest, setCreateCodeRequest] = useState<CreateTechCateDetailRequestDTO | null>(null);
    
    const [pageCopy, setPageCopy] = useState(1);
    const PAGE_SIZES_COPY = [10, 20, 30, 50, 100];
    const [pageSizeCopy, setPageSizeCopy] = useState(PAGE_SIZES_COPY[0]);
    const [techCatesListCopy, setTechCatesListCopy] = useState<GetTechCatesResponse>([]);
    const [totalRecordsCopy, setTotalRecordsCopy] = useState(0);

    const [pageMainCate, setPageMainCate] = useState(1);
    const PAGE_SIZES_MAIN_CATE = [10, 20, 30, 50, 100];
    const [pageSizeMainCate, setPageSizeMainCate] = useState(PAGE_SIZES_MAIN_CATE[0]);
    const [mainCateList, setMainCateList] = useState<GetMainCatesResponse>([]);
    const [totalRecordsMainCate, setTotalRecordsMainCate] = useState(0);
    const [selectedCodeMainCate, setSelectedCodeMainCate] = useState<MainCates | null>(null);
    const [selectedCodeDetailMainCate, setSelectedCodeDetailMainCate] = useState<GetMainCateDetailResponse | null>(null);
    const [updateCodeRequestMainCate, setUpdateCodeRequestMainCate] = useState<UpdateMainCateRequestDTO | null>(null);
    const [createCodeRequestMainCate, setCreateCodeRequestMainCate] = useState<CreateMainCateRequestDTO | null>(null);

    const [pageSubCate, setPageSubCate] = useState(1);
    const PAGE_SIZES_SUB_CATE = [10, 20, 30, 50, 100];
    const [pageSizeSubCate, setPageSizeSubCate] = useState(PAGE_SIZES_SUB_CATE[0]);
    const [subCateList, setSubCateList] = useState<GetsubCatesResponse>([]);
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
        postCreateSubCate
    } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'CODE_NAME_KR', title: '기술분류명' },
    ];

    const [techCatesSearch, setTechCatesSearch] = useState<string>('');
    const [techCatesSearchType, setTechCatesSearchType] = useState<string|null>(cols[0].accessor);
    const [techCatesSearchCopy, setTechCatesSearchCopy] = useState<string>('');
    const [techCatesSearchTypeCopy, setTechCatesSearchTypeCopy] = useState<string|null>(cols[0].accessor);

    const fetchTechCatesData = async (searchType = techCatesSearchType, keyword = techCatesSearch) => {
        let reqDTO: GetTechCatesRequestDTO = {
            searchType: searchType || '',
            keyword: keyword || '',
        };

        try {
            const response = await postGetTechCates(reqDTO, page-1, pageSize);
            setTechCatesList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchTechCatesDataCopy = async (searchType = techCatesSearchTypeCopy, keyword = techCatesSearchCopy) => {
        let reqDTO: GetTechCatesRequestDTO = {
            searchType: searchType || '',
            keyword: keyword || '',
        };

        try {
            const response = await postGetTechCates(reqDTO, pageCopy-1, pageSizeCopy);
            setTechCatesListCopy(response.content);
            setTotalRecordsCopy(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }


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
    }

    const fetchMainCateData = async (techCateCodeId: number) => {
        let reqDTO: GetMainCatesRequestDTO = {
            techCateCodeId: techCateCodeId,
        };

        try {
            const response = await postGetMainCates(reqDTO, pageMainCate-1, pageSizeMainCate);
            setMainCateList(response.content);
            setTotalRecordsMainCate(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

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
    }
    
    const fetchSubCateData = async (mainCateCodeId: number) => {
        let reqDTO: GetSubCatesRequestDTO = {
            mainCateCodeId: mainCateCodeId,
        };

        try {
            const response = await postGetSubCates(reqDTO, pageSubCate-1, pageSizeSubCate);
            setSubCateList(response.content);
            setTotalRecordsSubCate(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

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
    }

    
    const UpdateTechCateData = async () => {
        let reqDTO: UpdateTechCateDetailRequestDTO = updateCodeRequest;

        try {
            const response = await postUpdateTechCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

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
    }

    const UpdateMainCateData = async () => {
        let reqDTO: UpdateMainCateRequestDTO = updateCodeRequestMainCate;


        try {
            const response = await postUpdateMainCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const UpdateSubCateData = async () => {
        let reqDTO: UpdateSubCateRequestDTO = updateCodeRequestSubCate;


        try {
            const response = await postUpdateSubCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const CreateTechCateData = async () => {
        let reqDTO: CreateTechCateDetailRequestDTO = createCodeRequest;

        try {
            const response = await postCreateTechCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const CreateMainCateData = async () => {
        let reqDTO: CreateMainCateRequestDTO = createCodeRequestMainCate;

        try {
            const response = await postCreateMainCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const CreateSubCateData = async () => {
        let reqDTO: CreateSubCateRequestDTO = createCodeRequestSubCate;

        try {
            const response = await postCreateSubCate(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    
    const handleTechCatesSearch = () => {
        setPage(1);
        fetchTechCatesData();
    }

    const handleTechCatesSearchCopy = () => {
        setPageCopy(1);
        fetchTechCatesDataCopy();
    }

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
    }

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

    const handleClickCodeCateManage= (rowData: TechCates) => {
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
    }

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

    const handleClickMainCateManage= (rowData: MainCates) => {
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
    }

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
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={techCatesSearchType}
                            onChange={(e) => setTechCatesSearchType(e.target.value)}
                        >
                            {cols.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <div className="w-full">
                            <div className="flex">
                                <input 
                                    type="text" 
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                    placeholder="검색어 입력" 
                                    value={techCatesSearch} 
                                    onChange={(e) => setTechCatesSearch(e.target.value)} 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleTechCatesSearch();
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        handleTechCatesSearch();
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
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
                                render: (row) => (
                                    <div className="text-center">
                                        {row.startDate.split('T')[0]}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'endDate',
                                title: '종료일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="text-center">
                                        {row.endDate.split('T')[0]}
                                    </div>
                                ),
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
                    <Dialog as="div" open={modal} onClose={() => {
                        if (isEdit) {
                            handleCloseDetail();
                        } else {
                            handleCloseCreate();
                        }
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (isEdit) {
                                                    handleCloseDetail();
                                                } else {
                                                    handleCloseCreate();
                                                }
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="p-5 sm:p-8">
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
                                                            onChange={isEdit ? (e) => setUpdateCodeRequest({
                                                                ...updateCodeRequest,
                                                                codeNameKr: e.target.value,
                                                            }) : (e) => setCreateCodeRequest({
                                                                ...createCodeRequest,
                                                                codeNameKr: e.target.value,
                                                            })}
                                                        />
                                                    </div>

                                                    <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                            생성일
                                                        </label>
                                                        <div className="flex gap-2">
                                                            <Flatpickr
                                                                value={isEdit ? updateCodeRequest?.startDate : createCodeRequest?.startDate}
                                                                options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                                className="form-input w-40"
                                                                onChange={isEdit ? (date) => setUpdateCodeRequest({
                                                                    ...updateCodeRequest,
                                                                    startDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                }) : (date) => setCreateCodeRequest({
                                                                    ...createCodeRequest,
                                                                    startDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                })}
                                                                placeholder="시작일"
                                                            />
                                                            <Flatpickr
                                                                value={isEdit ? updateCodeRequest?.endDate : createCodeRequest?.endDate}
                                                                options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                                className="form-input w-40"
                                                                onChange={isEdit ? (date) => setUpdateCodeRequest({
                                                                    ...updateCodeRequest,
                                                                    endDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                }) : (date) => setCreateCodeRequest({
                                                                    ...createCodeRequest,
                                                                    endDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                })}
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
                                                                <input type="radio"
                                                                    className="form-radio"
                                                                    name="type"
                                                                    value="Y"
                                                                    checked={isEdit ? updateCodeRequest?.activeFlag === 'Y' : createCodeRequest?.activeFlag === 'Y'}
                                                                    onChange={isEdit ? (e) => setUpdateCodeRequest({
                                                                        ...updateCodeRequest,
                                                                        activeFlag: e.target.value,
                                                                    }) : (e) => setCreateCodeRequest({
                                                                        ...createCodeRequest,
                                                                        activeFlag: e.target.value,
                                                                    })}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio"
                                                                    className="form-radio"
                                                                    name="type"
                                                                    value="N"
                                                                    checked={isEdit ? updateCodeRequest?.activeFlag === 'N' : createCodeRequest?.activeFlag === 'N'}
                                                                    onChange={isEdit ? (e) => setUpdateCodeRequest({
                                                                        ...updateCodeRequest,
                                                                        activeFlag: e.target.value,
                                                                    }) : (e) => setCreateCodeRequest({
                                                                        ...createCodeRequest,
                                                                        activeFlag: e.target.value,
                                                                    })}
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
                                                            <div className="w-full flex flex-wrap gap-2">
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
                                                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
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
                                                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                                                        onClick={() => {
                                                                            handleTechCatesSearchCopy();
                                                                        }}
                                                                    >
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
                                                                                render: (row) => (
                                                                                    <div className="text-center">
                                                                                        {new Date(row.startDate).toISOString().split('T')[0]}
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                            {
                                                                                accessor: 'endDate',
                                                                                title: '종료일',
                                                                                width: 75,
                                                                                textAlign: 'center',
                                                                                render: (row) => (
                                                                                    <div className="text-center">
                                                                                        {new Date(row.endDate).toISOString().split('T')[0]}
                                                                                    </div>
                                                                                ),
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
                                                                                            onChange={() => setCreateCodeRequest({
                                                                                                ...createCodeRequest,
                                                                                                copyTechCateId: createCodeRequest?.copyTechCateId === row.codeId ? 0 : row.codeId,
                                                                                            })} 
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
                                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleUpdateTechCate()}>
                                                                수정
                                                            </button>
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCloseDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCreateTechCate()}>
                                                                등록
                                                            </button>
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleCloseCreate()}>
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
                                        <button
                                            type="button"
                                            onClick={() => handleCloseCodeCateManage()}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="panel mt-6">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                        기술분류명
                                                    </label>
                                                    <input 
                                                        id="programCode" 
                                                        type="text" 
                                                        className="form-input" 
                                                        placeholder="게시기간 표출" 
                                                        readOnly={true} 
                                                        value={`${selectedCode?.codeNameKr}`}
                                                    />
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
                                                                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto justify-center">
                                                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrder(row, "up")}>
                                                                                {"↓" as ReactNode}
                                                                            </div>
                                                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrder(row, "down")}>
                                                                                {"↑" as ReactNode}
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
                                        <button
                                            type="button"
                                            onClick={() => handleCloseMainCateManage()}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                    대분류명
                                                </label>
                                                <input 
                                                    id="programCode" 
                                                    type="text" 
                                                    className="form-input" 
                                                    placeholder="대분류명" 
                                                    readOnly={true} 
                                                    value={`${selectedCodeMainCate?.codeNameKr}`}
                                                />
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
                                                                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto justify-center">
                                                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrderSubCate(row, "up")}>
                                                                                {"↓" as ReactNode}
                                                                            </div>
                                                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleChangeOrderSubCate(row, "down")}>
                                                                                {"↑" as ReactNode}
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
                                        <button
                                            type="button"
                                            onClick={() => handleCloseMainCateDetail()}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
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
                                                    onChange={isEdit ? (e) => setUpdateCodeRequestMainCate({
                                                        ...updateCodeRequestMainCate,
                                                        codeNameKr: e.target.value,
                                                    }) : (e) => setCreateCodeRequestMainCate({
                                                        ...createCodeRequestMainCate,
                                                        codeNameKr: e.target.value,
                                                    })}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                    표출여부
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="Y"
                                                            checked={isEdit ? updateCodeRequestMainCate?.activeFlag === 'Y' : createCodeRequestMainCate?.activeFlag === 'Y'}
                                                            onChange={isEdit ? (e) => setUpdateCodeRequestMainCate({
                                                                ...updateCodeRequestMainCate,
                                                                activeFlag: e.target.value,
                                                            }) : (e) => setCreateCodeRequestMainCate({
                                                                ...createCodeRequestMainCate,
                                                                activeFlag: e.target.value,
                                                            })}
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                    </label>
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="N"
                                                            checked={isEdit ? updateCodeRequestMainCate?.activeFlag === 'N' : createCodeRequestMainCate?.activeFlag === 'N'}
                                                            onChange={isEdit ? (e) => setUpdateCodeRequestMainCate({
                                                                ...updateCodeRequestMainCate,
                                                                activeFlag: e.target.value,
                                                            }) : (e) => setCreateCodeRequestMainCate({
                                                                ...createCodeRequestMainCate,
                                                                activeFlag: e.target.value,
                                                            })}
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
                                        <button
                                            type="button"
                                            onClick={() => setPopup1(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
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
                                                    onChange={isEdit ? (e) => setUpdateCodeRequestSubCate({
                                                        ...updateCodeRequestSubCate,
                                                        codeNameKr: e.target.value,
                                                    }) : (e) => setCreateCodeRequestSubCate({
                                                        ...createCodeRequestSubCate,
                                                        codeNameKr: e.target.value,
                                                    })}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                    표출여부
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="Y"
                                                            checked={isEdit ? updateCodeRequestSubCate?.activeFlag === 'Y' : createCodeRequestSubCate?.activeFlag === 'Y'}
                                                            onChange={isEdit ? (e) => setUpdateCodeRequestSubCate({
                                                                ...updateCodeRequestSubCate,
                                                                activeFlag: e.target.value,
                                                            }) : (e) => setCreateCodeRequestSubCate({
                                                                ...createCodeRequestSubCate,
                                                                activeFlag: e.target.value,
                                                            })}
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                    </label>
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="N"
                                                            checked={isEdit ? updateCodeRequestSubCate?.activeFlag === 'N' : createCodeRequestSubCate?.activeFlag === 'N'}
                                                            onChange={isEdit ? (e) => setUpdateCodeRequestSubCate({
                                                                ...updateCodeRequestSubCate,
                                                                activeFlag: e.target.value,
                                                            }) : (e) => setCreateCodeRequestSubCate({
                                                                ...createCodeRequestSubCate,
                                                                activeFlag: e.target.value,
                                                            })}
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
        </div>
    );
};

export default TechnologyClassifyManagerListTable;
