'use client';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import 'tippy.js/dist/tippy.css';
import Flatpickr from 'react-flatpickr';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { 
    GetMembersResponse,
    Members,
    GetAllMainCateResponse
} from '@/types/advisorySystem/types';
import { 
    GetMembersRequestDTO,
    GetAllMainCateRequestDTO,
    GetMailTemplatesRequestDTO
} from '@/types/advisorySystem/parameters';



const SendingMailTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [membersList, setMembersList] = useState<GetMembersResponse>([]);
    const [selectedMembers, setSelectedMembers] = useState<Members | null>(null);
    const [checkedMembers, setCheckedMembers] = useState<Members[]>([]);

    const [allMainCateList, setAllMainCateList] = useState<GetAllMainCateResponse[]|null>(null);

    const [modal, setModal] = useState(false);
    const [mailTemplates, setMailTemplates] = useState<any>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
    const [sendType, setSendType] = useState<any>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

    const [adminInfo, setAdminInfo] = useState<any>(null);
    const [adminInfos, setAdminInfos] = useState<any>([]);
    const [selectedEmail, setSelectedEmail] = useState("");

    const { 
        postGetMembers,
        postGetAllMainCate,
        postGetMailTemplates,
        getAdminInfo,
        getAdminInfos,
    } = useApiAdvisorySystem();

    const colsSortNm = [
        { accessor: 'createdDate', title: '가입일시' },
        { accessor: 'memberId', title: '아이디' },
        { accessor: 'name', title: '이름' },
        { accessor: 'email', title: 'email' },
    ];

    const colsSort = [
        { accessor: 'asc', title: '오름차순' },
        { accessor: 'desc', title: '내림차순' },
    ];

    const colsIsComp = [
        { accessor: 'Y', title: '기업' },
        { accessor: 'N', title: '전문가' },
    ];

    const colsSearch = [
        { accessor: '', title: '전체' },
        { accessor: 'memberId', title: '아이디' },
        { accessor: 'name', title: '이름' },
        { accessor: 'email', title: 'email' },
    ];

    const [search, setSearch] = useState<string>('');
    const [searchType, setSearchType] = useState<string>(colsSearch[0].accessor);
    const [sortNm, setSortNm] = useState<string>(colsSortNm[0].accessor);
    const [sort, setSort] = useState<string>(colsSort[0].accessor);
    const [isComp, setIsComp] = useState<string>(colsIsComp[0].accessor);

    const [mainCateList, setMainCateList] = useState<any[]>([]);
    const [checkedMainCateList, setCheckedMainCateList] = useState<[]>([]);
    const [checkedSubCateList, setCheckedSubCateList] = useState<any[]>([]);


    const fetchMembersData = async (searchtype:string = searchType, keyword:string = search) => {
        let reqDTO: GetMembersRequestDTO = {
            isCompany: isComp,
            memberId: "",
            name: "",
            email: "",
            sortNm: sortNm,
            sort: sort,
            mainCateInfoList: mainCateList,
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchtype] = keyword;
        }

        try {
            const response = await postGetMembers(reqDTO, page-1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchAllMainCateData = async () => {
        let reqDTO: GetAllMainCateRequestDTO = {
            codeId: null,
        };

        try {
            const response = await postGetAllMainCate(reqDTO);
            setAllMainCateList(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleMembersSearch = () => {
        setPage(1);
        setSearch(search);
        fetchMembersData();
        handleInitMainCateList();
        setCheckedMainCateList([]);
        setCheckedSubCateList([]);
    }

    const handleInitMainCateList = () => {
        setMainCateList([]);
    }

    const handleSetMainCateList = () => {
        checkedSubCateList.forEach(item => {
            if (checkedMainCateList.includes(item.mainCateId)) {
                const existingMainCate = mainCateList.find(mainCate => mainCate.mainCateId === item.mainCateId);
                if (existingMainCate) {
                    existingMainCate.subCateInfoList.push({ subCateId: item.subCateId });
                } else {
                    setMainCateList(prev => [
                        ...prev,
                        { mainCateId: item.mainCateId, subCateInfoList: [{ subCateId: item.subCateId }] }
                    ]);
                }
            }
        });
    }

    const handleClickSendMail = async () => {
        try {
            const request: GetMailTemplatesRequestDTO = {
                isCompany: "",
                memberId: "",
                name: "",
                email: "",
                sortNm: "",
                sort: "",
                mainCateInfoList: []
            };
            const response = await postGetMailTemplates(request);
            setMailTemplates(response.content);

            if (response.content && response.content.length > 0) {
                setSelectedTemplate(response.content[0]);
            }

            const adminInfoResponse = await getAdminInfo();
            setAdminInfo(adminInfoResponse);
            //console.log("Admin Info:", adminInfoResponse);
            const adminInfoResponses = await getAdminInfos();
            setAdminInfos(adminInfoResponses);
            //console.log("Admin Infosss:", adminInfoResponses);
            setSelectedEmail(adminInfoResponse.name);
        } catch (error) {
            console.error("Error fetching mail templates", error);
        }
        setModal(true);
    }

    const handleTemplateChange = (event) => {
        const selectedTemplateId = event.target.value;
        const selected = mailTemplates.find(template => template.mailTemplateId === Number(selectedTemplateId));
        setSelectedTemplate(selected);
    };
    const handleChange = (e) => {
        setSelectedEmail(e.target.value);
    };

    const handleCloseSendMail = () => {
        setModal(false);
    }

    useEffect(() => {
        if (allMainCateList === null) {
            fetchAllMainCateData();
        }
    }, [allMainCateList]);

    useEffect(() => {
        fetchMembersData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={sortNm}
                            onChange={(e) => setSortNm(e.target.value)}
                        >
                            {colsSortNm.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            {colsSort.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={isComp}
                            onChange={(e) => setIsComp(e.target.value)}
                        >
                            {colsIsComp.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={searchType}
                            onChange={(e) => setSearchType(e.target.value)}
                        >
                            {colsSearch.map((col, i) => (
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
                                    value={search} 
                                    onChange={(e) => setSearch(e.target.value)} 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleMembersSearch();
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        handleMembersSearch();
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end mb-4">
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                        <label className="text-sm whitespace-nowrap mt-1 sm:mt-0">활동분야</label>
                        <div className="flex flex-col gap-1">
                            {/* First row checkboxes */}
                            <div className="flex flex-wrap gap-4 justify-end">
                                {allMainCateList?.map((item, index) => (
                                    <label key={index} className="flex items-center cursor-pointer">
                                        <input 
                                            type="checkbox" 
                                            className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" 
                                            checked={checkedMainCateList.some(mainCate => mainCate === item.mainCateCd)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setCheckedMainCateList([...checkedMainCateList, item.mainCateCd]);
                                                } else {
                                                    setCheckedMainCateList(checkedMainCateList.filter(mainCate => mainCate !== item.mainCateCd));
                                                }
                                            }}
                                        />
                                        <span className="text-sm">{item.mainCateNm}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <hr className="my-4 border-t border-gray-300 w-full" />
                
                <div className="flex justify-end mb-4">
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                        {/* Second row checkboxes */}
                        <div className="flex flex-wrap gap-4 justify-end">
                            {allMainCateList?.filter(mainCate => 
                                checkedMainCateList.some(item => item === mainCate.mainCateCd)
                            ).map((mainCate, index) => (
                                <div key={index}>
                                    <label className="text-sm whitespace-nowrap mt-1 sm:mt-0 text-right">{mainCate.mainCateNm}</label>
                                    <div className="flex flex-wrap gap-4 justify-end">
                                        {mainCate.subCateList.map((subCate, subIndex) => (
                                            <label key={subIndex} className="flex items-center cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" 
                                                    checked={checkedSubCateList.some(item => item.subCateId === subCate.subCateCd)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            const newItem = { subCateId: subCate.subCateCd, mainCateId: mainCate.mainCateCd };
                                                            setCheckedSubCateList([...checkedSubCateList, newItem]);
                                                        } else {
                                                            setCheckedSubCateList(checkedSubCateList.filter(item => item.subCateId !== subCate.subCateCd));
                                                        }
                                                        handleInitMainCateList();
                                                        handleSetMainCateList();
                                                    }}
                                                />
                                                <span className="text-sm">{subCate.subCateNm}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <hr className="my-4 border-t border-gray-300 w-full" />


                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={membersList}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'memberId',
                                title: '아이디',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '이름',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'email',
                                title: '이메일',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'createdDate',
                                title: '상태',
                                sortable: false,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="text-center">
                                        {`${row.createdDate.split('T')[0]} ${row.createdDate.split('T')[1].split('.')[0]}`}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'activate',
                                title: '선택',
                                sortable: false,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex items-center justify-center">
                                        <input 
                                            type="checkbox" 
                                            className="h-4 w-4 cursor-pointer" 
                                            checked={checkedMembers.some(member => member.memberId === row.memberId)}
                                            onChange={() => {
                                                if (checkedMembers.some(member => member.memberId === row.memberId)) {
                                                    setCheckedMembers(checkedMembers.filter(member => member !== row));
                                                } else {
                                                    setCheckedMembers([...checkedMembers, row]);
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
                        minHeight={200}
                        withTableBorder={true}
                    />
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => handleClickSendMail()}>
                            메일발송예약
                        </button>
                    </div>
                </div>
            </>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => handleCloseSendMail()}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => handleCloseSendMail()}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <form className="py-4 sm:py-6">
                                        {/* Form Groups */}
                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">보낸 메일:</span>
                                            <select className="form-select w-full flex-1" value={selectedEmail} onChange={handleChange}>
                                                <option value={adminInfo?.email}>
                                                    {adminInfo?.name} ({adminInfo?.email})
                                                </option>
                                                {adminInfos.map((admin, index) => (
                                                    <option key={index} value={admin.email}>
                                                        {admin.name} ({admin.email})
                                                    </option>
                                                ))}
                                            </select>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 폼:</span>
                                                <select className="form-select w-full flex-1" onChange={handleTemplateChange}>
                                                    {mailTemplates.map(template => (
                                                        <option key={template.mailTemplateId} value={template.mailTemplateId}>
                                                            {template.title}
                                                        </option>
                                                    ))}
                                                </select>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">폼 제목:</span>
                                                <textarea
                                                    className="form-input w-full flex-1 h-[2.3rem]"
                                                    value={selectedTemplate ? selectedTemplate.content : ""}
                                                    readOnly
                                                />
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-start">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 타입:</span>
                                                <div className="flex items-center gap-4 flex-wrap">
                                                    <label className="flex items-center">
                                                        <input type="radio" name="sendType" className="form-radio" />
                                                        <span className="ml-2">개별발송</span>
                                                    </label>
                                                    <label className="flex items-center">
                                                        <input type="radio" name="sendType" className="form-radio" />
                                                        <span className="ml-2">동보발송</span>
                                                    </label>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 대상:</span>
                                                <span>0명</span>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 일자:</span>
                                                <div className="flex flex-col sm:flex-row gap-2 w-full sm:flex-1">
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{
                                                            dateFormat: 'Y-m-d',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            static: true,
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input w-full sm:w-40"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="시작일"
                                                    />
                                                    <select className="form-select w-full sm:w-auto">
                                                        <option>선택</option>
                                                    </select>
                                                    <select className="form-select w-full sm:w-auto">
                                                        <option>선택</option>
                                                    </select>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-start">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0 sm:mt-2">첨부:</span>
                                                <div className="flex-1 w-full">
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap sm:flex-nowrap">
                                                        <input type="text" className="form-input flex-1" placeholder="파일 선택" readOnly />
                                                        <div className="flex gap-2 w-full sm:w-auto">
                                                            <button type="button" className="btn btn-success p-2 w-full sm:w-auto">
                                                                +
                                                            </button>
                                                            <button type="button" className="btn btn-danger p-2 w-full sm:w-auto">
                                                                -
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-gray-500">선택된 파일 없음</div>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                                            <button type="button" className="btn bg-primary text-white w-full sm:w-auto sm:min-w-[100px]">
                                                발송
                                            </button>
                                            <button type="button" className="btn bg-gray-400 text-white w-full sm:w-auto sm:min-w-[100px]" onClick={() => handleCloseSendMail()}>
                                                닫기
                                            </button>
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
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

export default SendingMailTable;