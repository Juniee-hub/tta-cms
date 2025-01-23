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
import { Experts, GetExpertsResponse, GetExpertLogResponse, ExpertLog, GetExpertAppResponse } from '@/types/advisorySystem/types';
import { GetExpertsRequestDTO, GetExpertIdRequestDTO } from '@/types/advisorySystem/parameters';


const rowData2 = [
    {
        turn: '순번',
        consultingTopic: '자문주제',
        expert: '전문가',
        progress: '진행상태',
        consultingDate: '자문일',
        classification: '구분',
    },
];

const ExpertListTable = () => {
    // show/hide
    const [page, setPage] = useState(1);
    const [notApproveFlag, setNotApproveFlag] = useState<string | null>(null);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [experts, setExperts] = useState<Experts[]>([]);
    const [checkedExperts, setCheckedExperts] = useState([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [expertLog, setExpertLog] = useState<any[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [expertApp, setExpertApp] = useState<GetExpertAppResponse[]>([]);


    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedExpert, setSelectedExpert] = useState<Experts | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [content, setContent] = useState('');
    const quillFormats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'align', 'list', 'bullet', 'color', 'background', 'link', 'image'];

    const { postGetExperts, postGetExpertLog, postGetExpertApp } = useApiAdvisorySystem();


    const handleChange = (value) => {
        setContent(value);
    };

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

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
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
//여기 수정
    // const fetchExpertAppData = async (username: string) => {
    //     let reqDTO: GetExpertIdRequestDTO = {
    //         expertId: username,
    //     };
        
    //     try {
    //         const response = await postGetExpertLog(reqDTO, page-1, pageSize);
    //         const newContent = response.content.flatMap(item => 
    //             item.cateList.length > 0 ? 
    //             item.cateList.map(cate => ({ ...item, cateNm: cate.cateNm })) : 
    //             [item]
    //         );
    //         setExpertLog(newContent);
    //         setTotalRecordsLog(response.totalElements);
    //     } catch (error) {
    //         console.error('Error:', error);
    //     }
    // }

    const handleRowClick = (row) => {
        setSelectedExpert(row);
        // fetchExpert(row.expertId);
        setShowDetails(true);
    };

    const handleRowClickLog = (row) => {
        setSelectedExpert(row);
        fetchExpertLogData(row.username);
        setModal(true);
    };

    useEffect(() => {
        fetchExpertsData();
    }, [page, notApproveFlag]);

    useEffect(() => {
        setPage(1);
        setLogPage(1);
    }, [pageSize, logPageSize, notApproveFlag]);

    useEffect(() => {
        if (selectedExpert) {
            fetchExpertLogData(selectedExpert.username);
        }
    }, [logPage, logPageSize]);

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
                                        <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                        <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                            onClick={() => {
                                                setPage(1);
                                                setSearch(search);
                                                fetchExpertsData();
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
                            <button type="button" className="btn btn-success text-nowrap text-white"
                            >
                                다운로드
                            </button>
                        </div>
                        <div className="datatables">
                            <DataTable
                                className="table-hover whitespace-nowrap"
                                records={experts}
                                columns={[
                                    {
                                        accessor: 'number',
                                        title: '번호',
                                        sortable: false,
                                        render: (row, index) => (page - 1) * pageSize + index + 1,
                                    },
                                    {
                                        accessor: 'name',
                                        title: '성명',
                                        sortable: false,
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
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'currentWorkplace',
                                        title: '소속',
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'position',
                                        title: '직위',
                                        sortable: false,
                                    },

                                    {
                                        accessor: 'cateNm',
                                        title: '대분류',
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'category',
                                        title: '휴대폰',
                                        sortable: false,
                                        render: (row) => (
                                            <div>
                                                {`${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`}
                                            </div>
                                        )
                                    },
                                    {
                                        accessor: 'email',
                                        title: '이메일',
                                        sortable: false,
                                        render: (row) => (
                                            <div>
                                                {`${row.emailHead}@${row.emailTail}`}
                                            </div>
                                        )
                                    },
                                    {
                                        accessor: 'approvalDate',
                                        title: '승인일자',
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'publicFlag',
                                        title: '외부공개여부',
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'expertType',
                                        title: '전문가',
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'typeNm',
                                        title: '구분',
                                        sortable: false,
                                    },
                                    {
                                        accessor: 'historyManagement',
                                        title: '이력관리',
                                        sortable: false,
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
                                        sortable: false,
                                        render: () => (
                                            <div className="flex items-center justify-center">
                                                <input type="checkbox" className="h-4 w-4 cursor-pointer" />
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
                                                            columns={[
                                                                {
                                                                    accessor: 'index',
                                                                    title: '순번',
                                                                    sortable: false,
                                                                    render: (_, index) => index + 1 + logPageSize * (logPage - 1),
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
                                                            highlightOnHover
                                                            sortStatus={sortStatus}
                                                            onSortStatusChange={setSortStatus}
                                                            minHeight={200}
                                                            withTableBorder={true}
                                                        />
                                                    </div>
                                                </>
                                                <div className="my-4 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal(false)}>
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
                                                value="02"
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value="145"
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value="6709"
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
                                                value="010"
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value="1112"
                                                readOnly
                                                className="w-20 md:w-24 px-2 py-1 border rounded bg-gray-100 text-center"
                                            />
                                            <span className="text-gray-500 self-center">-</span>
                                            <input
                                                type="text"
                                                value="4564"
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
                                            value={'(주) 한국전자'}
                                            readOnly
                                        />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">직위</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                            value={'기술이사'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-40 font-medium mb-1 md:mb-0">전공분야</label>
                                        <div className="border rounded w-full">
                                            <div className="font-medium text-center p-2 bg-gray-50 border-b text-sm md:text-base">학력 입력</div>
                                            <div className="p-3 md:p-4 space-y-3">
                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-full md:w-24 mb-1 md:mb-0">드랍다운</label>
                                                    <input type="text" className="form-input w-full md:flex-1" value="학교명(입력줄)" readOnly />
                                                </div>

                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-full md:w-24 mb-1 md:mb-0">학사</label>
                                                    <input type="text" className="form-input w-full md:flex-1" value="입학/졸업연월" readOnly />
                                                </div>

                                                {['석사', '박사'].map((degree) => (
                                                    <div key={degree} className="flex flex-col md:flex-row md:items-center">
                                                        <label className="w-full md:w-24 mb-1 md:mb-0">{degree}</label>
                                                        <div className="grid grid-cols-2 gap-2 md:gap-4 w-full md:flex-1">
                                                            <input type="text" className="form-input" value="추가" readOnly />
                                                            <input type="text" className="form-input" value="삭제" readOnly />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-40 font-medium mb-1 md:mb-0">경력</label>
                                        <div className="border rounded w-full">
                                            <div className="font-medium text-center p-2 bg-gray-50 border-b text-sm md:text-base">회사명 입력</div>
                                            <div className="p-3 md:p-4 space-y-3">
                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <input type="text" className="form-input flex-1" value="회사명(입력줄)" readOnly />
                                                </div>

                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <input type="text" className="form-input flex-1" value="입/퇴사일 (데이트피커)" readOnly />
                                                </div>

                                                <div className="grid grid-cols-2 gap-2 md:gap-4 w-full md:flex-1">
                                                    <input type="text" className="form-input" value="추가" readOnly />
                                                    <input type="text" className="form-input" value="삭제" readOnly />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">전문가 기술분류</label>
                                        <div className="space-y-2 w-full px-4">
                                            {[
                                                {
                                                    options: [
                                                        { label: '통신망', value: 'network' },
                                                        { label: '정보통신기술융합', value: 'ict' },
                                                        { label: '정보보호', value: 'security' }
                                                    ]
                                                },
                                                {
                                                    options: [
                                                        { label: '클라우드/빅데이터', value: 'cloud' },
                                                        { label: '소프트웨어/콘텐츠', value: 'software' }
                                                    ]
                                                },
                                                {
                                                    options: [
                                                        { label: '방송', value: 'broadcast' },
                                                        { label: '전파/이동통신', value: 'radio' },
                                                        { label: '사물인터넷', value: 'iot' }
                                                    ]
                                                }
                                            ].map((group, idx) => (
                                                <div key={idx} className="flex flex-wrap gap-2 md:gap-4">
                                                    {group.options.map((option) => (
                                                        <label key={option.value} className="flex items-center gap-2 min-w-[120px]">
                                                            <input
                                                                type="checkbox"
                                                                name={`tech_${option.value}`}
                                                                className="form-checkbox"
                                                            />
                                                            <span className="text-xs md:text-sm">{option.label}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setShowDetails(false)}>
                                    승인
                                </button>
                                <button type="button" className="btn btn-success text-nowrap text-white">
                                    반려
                                </button>
                            </div>
                        </div>

                        <div className="w-full">
                            <div className="border rounded p-3 md:p-4">

                                <div className="flex flex-col md:flex-row md:items-center mb-3 md:mb-4">
                                    <label className="w-full md:w-32 font-medium mb-1 md:mb-0">자문가능분야</label>
                                    <input
                                        type="text"
                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded h-10 md:h-12 text-center"
                                        placeholder="YYYY-MM-DD"
                                        value={'자문가능분야'}
                                        readOnly
                                    />
                                </div>
                                <div className="space-y-3 md:space-y-4">
                                    {[
                                        { label: '승인여부', options: ['승인', '미승인'], name: 'approval' },
                                        { label: '외부공개', options: ['공개', '미공개'], name: 'disclosure' },
                                        { label: '전문가 분류', options: ['내부전문가', '외부전문가'], name: 'expertType' },
                                        { label: '구분', options: ['산업계', '학계', '연구소'], name: 'division' },
                                    ].map((item, idx) => (
                                        <div className="flex flex-col md:flex-row md:items-center" key={idx}>
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">{item.label}</label>
                                            <div className="flex flex-wrap gap-4">
                                                {item.options.map((option, index) => (
                                                    <label key={index} className="flex items-center gap-2 min-w-[100px]">
                                                        <input
                                                            type="radio"
                                                            name={item.name}
                                                            className="form-radio"
                                                        />
                                                        <span className="text-sm md:text-base">{option}</span>
                                                    </label>
                                                ))}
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
                                            value={'단순표출'}
                                            readOnly
                                        />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">승인일</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                            placeholder="YYYY-MM-DD"
                                            value={'단순표출'}
                                            readOnly
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col md:flex-row md:items-center mt-4">
                                    <label className="w-full md:w-40 font-medium mb-1 md:mb-0">추가정보</label>
                                    <ReactQuill
                                        value={content}
                                        onChange={handleChange}
                                        modules={quillModules}
                                        formats={quillFormats}
                                        placeholder="내용을 입력하세요..."
                                        style={{ height: '80%', borderRadius: '8px' }}
                                    />

                                </div>

                                <div className="space-y-3 md:space-y-4 mt-3 md:mt-4">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">우수전문가</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                            placeholder="YYYY-MM-DD"
                                            value={'입력폼'}
                                            readOnly
                                        />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="w-full md:w-32 font-medium mb-1 md:mb-0">기타</label>
                                        <input
                                            type="text"
                                            className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                            placeholder="YYYY-MM-DD"
                                            value={'기타 참고사항 기재(텍스트박스)'}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setShowDetails(false)}>
                                    승인
                                </button>
                                <button type="button" className="btn btn-success text-nowrap text-white" onClick={() => setModal2(true)}>
                                    반려
                                </button>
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

                                                <div className="border rounded flex flex-col gap-3 sm:gap-4 py-6 sm:py-12 md:py-32 px-3 sm:px-4 text-sm sm:text-base">
                                                    <p>귀하께서 신청하신 기업 회원가입 건과 관련하여 제출하신 사업자등록증을 검토한 결과, 해당 사업자등록증의 유효기간이 만료되었거나 등록증 자체의 유효성을 확인할 수 없는 문제가 발견되었습니다. 유효하지 않은 사업자등록증으로는 회원가입 승인이 어려운 점 양해 부탁드립니다.</p>

                                                    <p>회원가입 승인을 위해 유효한 사업자등록증을 다시 제출해 주시길 요청드립니다. 새롭게 제출된 서류가 확인되는 즉시 신속히 처리하도록 하겠습니다. 추가 문의 사항이 있으시면 언제든 고객센터로 연락 주십시오.</p>

                                                    <p>감사합니다.</p>
                                                </div>

                                                <div className="flex justify-center mt-4 sm:mt-6">
                                                    <button type="button" className="btn btn-success text-white px-6 py-2" onClick={() => setModal2(false)}>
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
