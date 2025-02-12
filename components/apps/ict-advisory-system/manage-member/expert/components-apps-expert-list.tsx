'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useSelector } from 'react-redux';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { Experts, GetExpertsResponse, GetExpertLogResponse, ExpertLog, GetExpertAppResponse, GetAllMainCateResponse } from '@/types/advisorySystem/types';
import { GetExpertsRequestDTO, GetExpertIdRequestDTO, UpdateExpertStatusRequestDTO, GetAllMainCateRequestDTO, UpdateExpertAdditionalInfoRequestDTO, DownloadExcelExpertRequestDTO } from '@/types/advisorySystem/parameters';
import { DEXT5Editor } from 'dext5editor-react';


const ExpertListTable = () => {
    const [page, setPage] = useState(1);
    const [notApproveFlag, setNotApproveFlag] = useState<string | null>(null);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [experts, setExperts] = useState<Experts[]>([]);
    const [expertsAdditionalInfo, setExpertsAdditionalInfo] = useState<UpdateExpertAdditionalInfoRequestDTO>();
    const [checkedExperts, setCheckedExperts] = useState<[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [expertLog, setExpertLog] = useState<any[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [expertApp, setExpertApp] = useState<GetExpertAppResponse>();
    const [allMainCate, setAllMainCate] = useState<GetAllMainCateResponse>();


    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [selectedExpert, setSelectedExpert] = useState<Experts | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const quillFormats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'align', 'list', 'bullet', 'color', 'background', 'link', 'image'];

    const { postGetExperts, postGetExpertLog, postGetExpertApp, postGetAllMainCate, postUpdateExpertStatus, postUpdateExpertAdditionalInfo, postExpertDownloadExcel } = useApiAdvisorySystem();


    const quillModules = {
        toolbar: [
            [{ header: '1' }, { header: '2' }, { font: [] }],
            [{ size: [] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ align: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ color: [] }, { background: [] }],
            ['link', 'image'],
            ['clean'],
        ],
    };

    const cols = [
        { accessor: 'name', title: '성명' },
        { accessor: 'userId', title: '아이디' },
        { accessor: 'currentWorkplace', title: '전문가소속' },
    ];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');

    const [rejectReason, setRejectReason] = useState('');

    const fetchExpertsData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: GetExpertsRequestDTO = {
            name: null,
            userId: null,
            cnsutAreas: null,
            currentWorkplace: null,
            notApproveFlag: notApproveFlag,
        };
        
        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetExperts(reqDTO, page-1, pageSize);
            setExperts(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchExpertLogData = async (username: string) => {
        let reqDTO: GetExpertIdRequestDTO = {
            expertId: username,
        };
        
        try {
            const response = await postGetExpertLog(reqDTO, page-1, pageSize);
            const newContent = response.content.flatMap(item => 
                item.cateList.length > 0 ? 
                item.cateList.map(cate => ({ ...item, cateNm: cate.cateNm })) : 
                [item]
            );
            setExpertLog(newContent);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchExpertAppData = async (username: string) => {
        let reqDTO: GetExpertIdRequestDTO = {
            expertId: username,
        };
        
        try {
            const response = await postGetExpertApp(reqDTO);
            setExpertApp(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchAllMainCateData = async (codeId: number|null=null) => {
        let reqDTO: GetAllMainCateRequestDTO = {
            codeId: codeId,
        };

        try {
            const response = await postGetAllMainCate(reqDTO);
            setAllMainCate(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchExpertDownloadExcelData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: DownloadExcelExpertRequestDTO = {
            name: null,
            userId: null,
            cnsutAreas: null,
            currentWorkplace: null,
            notApproveFlag: notApproveFlag,
            expertList: checkedExperts,
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        console.log("reqDTO", reqDTO);

        try {
            const response = await postExpertDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '전문가.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const updateExpertStatus = async (expertId: string, status: number, rejectReason: string="") => {
        let reqDTO: UpdateExpertStatusRequestDTO = {
            expertId: expertId,
            status: status,
            rejectReason: rejectReason,
        };

        try {
            const response = await postUpdateExpertStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const updateExpertAdditionalInfo = async () => {
        let reqDTO: UpdateExpertAdditionalInfoRequestDTO = expertsAdditionalInfo;

        try {
            const response = await postUpdateExpertAdditionalInfo(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleRowClick = async (row) => {
        await setSelectedExpert(row);
        await fetchAllMainCateData();
        await fetchExpertAppData(row.username);
        setShowDetails(true);
        
    };
    
    const handleRowClickLog = (row) => {
        setSelectedExpert(row);
        fetchExpertLogData(row.username);
        setModal(true);
    };

    const handleInitExpert = () => {
        setSelectedExpert(null);
        setExpertApp(undefined);
        handleInitExpertAdditionalInfo();
    }
    
    const handleUpdateExpertStatus = async (expertId: string, status: number, rejectReason: string="") => {
        await updateExpertStatus(expertId, status, rejectReason);
        await fetchExpertsData();
        // setRejectReason('');
        // setSelectedExpert(null);
        // setShowDetails(false);
    };

    const handleUpdateExpertAdditionalInfo = async () => {
        await updateExpertAdditionalInfo();
        await fetchExpertsData();
        await fetchExpertAppData(selectedExpert.username);
        // setSelectedExpert(null);
        // setShowDetails(false);
    };

    const handleDownload = async () => {
        await fetchExpertDownloadExcelData();
    }

    const handleInitExpertAdditionalInfo = () => {
        setExpertsAdditionalInfo({
            expertId: "",    
            publicFlag: 0,
            type: 0,
            cate: 0,
            additionalInfo: "",
            recognizedExpert: "",
            others: ""
        });
    }

    useEffect(() => {
        fetchExpertsData();
    }, [page]);

    useEffect(() => {
        fetchExpertsData();
        setCheckedExperts([]);
    }, [notApproveFlag]);

    useEffect(() => {
        setPage(1);
        setLogPage(1);
    }, [pageSize, logPageSize, notApproveFlag]);

    useEffect(() => {
        if (selectedExpert) {
            fetchExpertLogData(selectedExpert.username);
        }
    }, [logPage, logPageSize]);

    useEffect(() => {
        if (expertApp) {
            setExpertsAdditionalInfo({
                expertId : expertApp?.expertId || "",
                additionalInfo: expertApp?.additionalInfo || "",
                cate : expertApp?.cateCd || 0,
                others : expertApp?.others || "",
                publicFlag : expertApp?.publicFlagCd || 0,
                recognizedExpert : expertApp?.recognizedExpert || "",
                type: expertApp?.typeCd || 0,
            });
        } else {
            handleInitExpertAdditionalInfo();
        }
    }, [expertApp]);

    useEffect(() => {
        let previousContent = '';
        // Function to capture value on changes
        const handleValueChange = () => {
            const content = (window as any).DEXT5?.getBodyValue('content');
            if (content !== previousContent) {
                previousContent = content; // Update the previous content
                setExpertsAdditionalInfo((prev) => ({ ...prev, additionalInfo: content }));
            }
        };
    
        // Add a periodic check to simulate `onChange`
        const interval = setInterval(() => {
            handleValueChange();
        }, 800);
    
        return () => clearInterval(interval); // Clean up on unmount
    }, []);
    

    return (
        <>
            {!showDetails ? (
                <div className="panel mt-6">
                    <>
                        <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                            <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                                <select
                                    className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                    value={searchtype}
                                    onChange={(e) => setSearchType(e.target.value)}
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
                                            className="form-input rounded-md" 
                                            placeholder="검색어 입력" 
                                            value={search} 
                                            onChange={(e) => setSearch(e.target.value)} 
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    setPage(1);
                                                    setSearch(search);
                                                    fetchExpertsData();
                                                    setCheckedExperts([]);
                                                }
                                            }}
                                        />
                                        <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                            onClick={() => {
                                                setPage(1);
                                                setSearch(search);
                                                fetchExpertsData();
                                                setCheckedExperts([]);
                                            }}>
                                            검색
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mb-4 flex items-center justify-end gap-2">
                            <button 
                                type="button" 
                                className={`btn text-nowrap text-white ${notApproveFlag ? 'btn-primary' : 'bg-gray-400'}`} 
                                onClick={() => {
                                    setNotApproveFlag(notApproveFlag === null ? "Y" : null);
                                    setPage(1);
                                }}
                            >
                                {notApproveFlag === null ? '미승인 전문가만 보기' : '미승인 전문가만 보기 해제'}
                            </button>
                            <button type="button" className="btn btn-success text-nowrap text-white" onClick={handleDownload}
                            >
                                다운로드
                            </button>
                        </div>
                        <div className="datatables">
                            <DataTable<Experts>
                                className="table-hover whitespace-nowrap"
                                records={experts}
                                noRecordsText="등록된 데이터가 없습니다."
                                columns={[
                                    {
                                        accessor: 'rowNum',
                                        title: '번호',
                                        width: 50,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'name',
                                        title: '성명',
                                        width: 100,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800"
                                                onClick={() => handleRowClick(row)}>
                                                {row.name as ReactNode}
                                            </div>
                                        )
                                    },
                                    {
                                        accessor: 'username',
                                        title: '아이디',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'currentWorkplace',
                                        title: '소속',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'position',
                                        title: '직위',
                                        width: 75,
                                        textAlign: 'center',
                                    },

                                    {
                                        accessor: 'cateNm',
                                        title: '대분류',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'category',
                                        title: '휴대폰',
                                        width: 75,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="text-center break-words">
                                                {`${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`}
                                            </div>
                                        )
                                    },
                                    {
                                        accessor: 'email',
                                        title: '이메일',
                                        width: 100,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="text-left break-words">
                                                {`${row.emailHead}@${row.emailTail}`}
                                            </div>
                                        )
                                    },
                                    {
                                        accessor: 'approvalDate',
                                        title: '승인일자',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'publicFlag',
                                        title: '외부공개여부',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'expertType',
                                        title: '전문가',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'typeNm',
                                        title: '구분',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'historyManagement',
                                        title: '이력관리',
                                        width: 75,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => {
                                                handleRowClickLog(row);
                                            }}>
                                                {"이력관리" as ReactNode}
                                            </div>
                                        ),
                                    },
                                    {
                                        accessor: 'selection',
                                        title: '선택',
                                        width: 75,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="flex items-center justify-center">
                                                <input 
                                                    type="checkbox" 
                                                    className="h-4 w-4 cursor-pointer" 
                                                    checked={checkedExperts.includes(row.username)}
                                                    onChange={() => {
                                                        if (checkedExperts.includes(row.username)) {
                                                            setCheckedExperts(checkedExperts.filter(username => username !== row.username));
                                                        } else {
                                                            setCheckedExperts([...checkedExperts, row.username]);
                                                        }
                                                    }} 
                                                />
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
                        </div>

                        <Transition appear show={modal} as={Fragment}>
                            <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                                    <h1 className="text-center text-xl font-bold">관리자문 내역 이관</h1>
                                                </div>
                                                <>
                                                    <div className="datatables">
                                                        <DataTable
                                                            className="table-hover whitespace-nowrap"
                                                            records={expertLog}
                                                            noRecordsText="등록된 데이터가 없습니다."
                                                            columns={[
                                                                {
                                                                    accessor: 'rowNum',
                                                                    title: '번호',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'cnsutTitle',
                                                                    title: '자문주제',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'statusNm',
                                                                    title: '진행상태',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'cnsutDate',
                                                                    title: '자문일',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'cateNm',
                                                                    title: '구분',
                                                                    sortable: false,
                                                                },
                                                            ]}
                                                            totalRecords={totalRecordsLog}
                                                            recordsPerPage={logPageSize}
                                                            page={logPage}
                                                            onPageChange={(p) => setLogPage(p)}
                                                            onRecordsPerPageChange={setLogPageSize}
                                                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                            sortStatus={sortStatus}
                                                            onSortStatusChange={setSortStatus}
                                                            minHeight={200}
                                                            withTableBorder={true}
                                                        />
                                                    </div>
                                                </>
                                                <div className="my-4 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => {
                                                        setModal(false);
                                                        handleInitExpert();
                                                    }}>
                                                        목록
                                                    </button>
                                                </div>
                                            </Dialog.Panel>
                                        </Transition.Child>
                                    </div>
                                </div>
                            </Dialog>
                        </Transition>
                    </>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                        <div className="w-full">
                            <div className="border rounded p-3 md:p-4">
                                <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-center">기본정보</h3>
                                <div className="space-y-3 md:space-y-4">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">유선전화</label>
                                        <div className="flex gap-2 flex-1 flex-wrap">
                                            <input
                                                type="text"
                                                value={expertApp?.phoneHead || ''}
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value={expertApp?.phoneMid || ''}
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value={expertApp?.phoneTail || ''}
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">휴대전화</label>
                                        <div className="flex gap-2 flex-1 flex-wrap">
                                            <input
                                                type="text"
                                                value={expertApp?.mobileHead || ''}
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value={expertApp?.mobileMid || ''}
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value={expertApp?.mobileTail || ''}
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">현 근무처</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                            value={expertApp?.currentWorkplace || ''}
                                            readOnly
                                        />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">직위</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                            value={expertApp?.position || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-40 font-medium mb-1 md:mb-0">전공분야</label>
                                        <div className="border rounded w-full">
                                            <div className="p-3 md:p-4 space-y-3">
                                                {expertApp?.expertAppEduReqDTOList?.map((degree, index) => (
                                                    <div key={`edu-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                        <div className="grid grid-cols-5 gap-2 md:gap-4 w-full md:flex-1">
                                                            <label className="col-span-1 mb-1 md:mb-0">{degree.typeNm}</label>
                                                            <label className="col-span-1 mb-1 md:mb-0">{degree.schoolName}</label>
                                                            <label className="col-span-3 mb-1 md:mb-0 text-right">{`${degree.enrollmentDate} ~ ${degree.graduationDate}`}</label>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-40 font-medium mb-1 md:mb-0">경력</label>
                                        <div className="border rounded w-full">
                                            <div className="p-3 md:p-4 space-y-3">
                                                {expertApp?.expertAppCareerReqDTOList?.map((career, index) => (
                                                    <div key={`career-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                        <label className="w-full md:w-28 mb-1 md:mb-0">{career.compName}</label>
                                                        <div className="grid grid-cols-1 gap-2 md:gap-4 w-full md:flex-1">
                                                            <label className="w-full mb-1 md:mb-0 text-right">{`${career.resignationDate} ~ ${career.resignationDate}`}</label>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-40 font-medium mb-1 md:mb-0">전문가 기술분류</label>
                                        <div className="border rounded w-full">
                                            <div className="space-y-2 w-full px-4">
                                                <div></div>
                                                {allMainCate.reduce((rows, cate, index) => {
                                                    if (index % 2 === 0) rows.push([]); // 새로운 행 추가
                                                    rows[rows.length - 1].push(cate); // 현재 카테고리 추가
                                                    return rows;
                                                }, []).map((row, rowIndex) => (
                                                    <div key={rowIndex} className="grid grid-cols-2 gap-2 md:gap-4 w-full md:flex-1">
                                                        {row.map((cate, idx) => {
                                                            // 체크박스 체크 여부 결정
                                                            const isChecked = expertApp?.expertAppTechMainCateReqDTOList?.some(item => item.mainCateNm === cate.mainCateNm);
                                                            return (
                                                                <label key={`${cate.mainCateNm}-${idx}`} className="flex items-center gap-2 min-w-[120px]">
                                                                    <input
                                                                        type="checkbox"
                                                                        name={`tech_${cate.mainCateNm}`}
                                                                        className="form-checkbox cursor-default"
                                                                        checked={isChecked}
                                                                    />
                                                                    <span className="text-xs md:text-sm">{cate.mainCateNm}</span>
                                                                </label>
                                                            );
                                                        })}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">자문가능분야</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded h-10 md:h-12 text-center"
                                            value={expertApp?.cnsutAreas || ''}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border rounded p-3 md:p-4">
                            <div className="grid grid-rows-1 md:grid-rows-1 gap-6 p-4">
                                <div className="w-full">
                                    <div className="border rounded p-3 md:p-4">
                                        <div className="space-y-3 md:space-y-4">
                                            <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-center">승인정보</h3>
                                            {[
                                                { label: '승인여부', options: ['미승인', '승인', '반려'], codes: [295, 296, 297], name: 'approval', value: expertApp?.statusCd || 0},
                                            ].map((item, idx) => (
                                                <div className="flex flex-col md:flex-row md:items-center" key={idx}>
                                                    <label className="w-full md:w-32 font-medium mb-1 md:mb-0">{item.label}</label>
                                                    <div className="flex flex-wrap gap-4">
                                                        {item.options.map((option, index) => {
                                                            return (
                                                                <label key={index} className="flex items-center gap-2 min-w-[100px]">
                                                                    <input
                                                                        type="radio"
                                                                        name={item.name}
                                                                        className="form-radio cursor-default"
                                                                        checked={item.value === item.codes[index]}
                                                                    />
                                                                    <span className="text-sm md:text-base">{option}</span>
                                                                </label>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="space-y-3 md:space-y-4 mt-3 md:mt-4">
                                            <div className="flex flex-col md:flex-row md:items-center">
                                                <label className="w-full md:w-32 font-medium mb-1 md:mb-0">등록일</label>
                                                <input
                                                    type="text"
                                                    className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                    placeholder="YYYY-MM-DD"
                                                    value={expertApp?.createdDate ? new Date(expertApp.createdDate).toISOString().split('T')[0].replace(/-/g, '-') : ''}
                                                    readOnly
                                                />
                                            </div>

                                            <div className="flex flex-col md:flex-row md:items-center">
                                                <label className="w-full md:w-32 font-medium mb-1 md:mb-0">승인일</label>
                                                <input
                                                    type="text"
                                                    className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                    placeholder="YYYY-MM-DD"
                                                    value={expertApp?.approvalDate ? new Date(expertApp.approvalDate).toISOString().split('T')[0].replace(/-/g, '-') : ''}
                                                    readOnly
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                        <button
                                            type="button" 
                                            className="btn btn-primary text-nowrap text-white"
                                            onClick={() => handleUpdateExpertStatus(expertApp.expertId, 296, " ")}
                                        >
                                            승인
                                        </button>
                                        <button type="button" className="btn btn-success text-nowrap text-white" onClick={() => setModal2(true)}>
                                            반려
                                        </button>
                                    </div>
                                </div>
                                <div className="w-full">
                                    <div className="border rounded p-3 md:p-4">
                                        <div className="space-y-3 md:space-y-4">
                                            <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-center">추가정보</h3>
                                            {[
                                                { label: '외부공개', options: ['공개', '미공개'], codes: [299, 300], name: 'publicFlag', value: expertApp.publicFlagCd || 0},
                                                { label: '전문가 분류', options: ['내부전문가', '외부전문가'], codes: [302, 303], name: 'type', value: expertApp.typeCd || 0},
                                                { label: '구분', options: ['산업계', '학계', '연구소'], codes: [305, 306, 307], name: 'cate', value: expertApp.cateCd || 0},
                                            ].map((item, idx) => (
                                                <div className="flex flex-col md:flex-row md:items-center" key={idx}>
                                                    <label className="w-full md:w-32 font-medium mb-1 md:mb-0">{item.label}</label>
                                                    <div className="flex flex-wrap gap-4">
                                                        {item.options.map((option, index) => {
                                                            const isChecked = item.value === item.codes[index];
                                                            return (
                                                                <label key={index} className="flex items-center gap-2 min-w-[100px]">
                                                                    <input
                                                                        type="radio"
                                                                        name={item.name}
                                                                        className="form-radio"
                                                                        checked={expertsAdditionalInfo[item.name] === item.codes[index]}
                                                                        onChange={() => {
                                                                            setExpertsAdditionalInfo(prev => ({ ...prev, [item.name]: item.codes[index] }));
                                                                        }}
                                                                    />
                                                                    <span className="text-sm md:text-base">{option}</span>
                                                                </label>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex flex-col md:flex-row md:items-center mt-4">
                                            <label className="w-full md:w-40 font-medium mb-1 md:mb-0">추가정보</label>
                                            <DEXT5Editor 
                                                id="content" 
                                                initData={expertApp?.additionalInfo}
                                                config={{
                                                    HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                    ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                }}
                                            />
                                        </div>

                                        <div className="space-y-3 md:space-y-4 mt-3 md:mt-4">
                                            <div className="flex flex-col md:flex-row md:items-center">
                                                <label className="w-full md:w-32 font-medium mb-1 md:mb-0">우수전문가</label>
                                                <input
                                                    type="text"
                                                    className="form-input w-full md:flex-1 rounded"
                                                    value={expertsAdditionalInfo.recognizedExpert || ''}
                                                    onChange={(e) => setExpertsAdditionalInfo(prev => ({ ...prev, recognizedExpert: e.target.value }))}
                                                />
                                            </div>

                                            <div className="flex flex-col md:flex-row md:items-center">
                                                <label className="w-full md:w-32 font-medium mb-1 md:mb-0">기타</label>
                                                <input
                                                    type="text"
                                                    className="form-input w-full md:flex-1 rounded"
                                                    value={expertsAdditionalInfo.others || ''}
                                                    onChange={(e) => setExpertsAdditionalInfo(prev => ({ ...prev, others: e.target.value }))}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                        <button
                                            type="button" 
                                            className="btn btn-primary text-nowrap text-white"
                                            onClick={() => handleUpdateExpertAdditionalInfo()}
                                        >
                                            저장
                                        </button>
                                        <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => {
                                            handleInitExpert();
                                            setShowDetails(false);
                                        }}>
                                            목록
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <Transition appear show={modal2} as={Fragment}>
                        <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 md:px-10 lg:px-36 text-black dark:text-white-dark">
                                            <div className="p-4 sm:p-6">
                                                <h1 className="text-base sm:text-lg text-center mb-4 sm:mb-6">반려사유 입력</h1>
                                                <textarea
                                                    className="border rounded flex flex-col gap-3 sm:gap-4 py-6 sm:py-12 md:py-32 px-3 sm:px-4 text-sm sm:text-base form-input"
                                                    placeholder="반려사유를 입력하세요."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                <div className="flex justify-center mt-4 sm:mt-6">
                                                    <button type="button" className="btn btn-success text-white px-6 py-2" onClick={() => {
                                                        handleUpdateExpertStatus(expertApp.expertId, 297, rejectReason);
                                                        setModal2(false);
                                                    }}>
                                                        저장
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </>
            )}
        </>
    );
};

export default ExpertListTable;
