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
import { Korean } from 'flatpickr/dist/l10n/ko.js';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMembersResponse, Members, GetAllMainCateResponse } from '@/types/advisorySystem/types';
import { GetMembersRequestDTO, GetAllMainCateRequestDTO, GetMailTemplatesRequestDTO } from '@/types/advisorySystem/parameters';

const defaultFilters = {
    isCompany: '',
    sortNm: '',
    sort: '',
    memberId: '',
    name: '',
    email: '',
    mainCateList: [],
};

let fixedFilters = defaultFilters;

const SendingMailTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [membersList, setMembersList] = useState<GetMembersResponse>([]);
    const [selectedMembers, setSelectedMembers] = useState<Members | null>(null);
    const [checkedMembers, setCheckedMembers] = useState<Members[]>([]);

    const [allMainCateList, setAllMainCateList] = useState<GetAllMainCateResponse[] | null>(null);

    const [modal, setModal] = useState(false);
    const [mailTemplates, setMailTemplates] = useState<any>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
    const [sendType, setSendType] = useState<any>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

    const [adminInfo, setAdminInfo] = useState<any>(null);
    const [adminInfos, setAdminInfos] = useState<any>([]);
    const [selectedEmail, setSelectedEmail] = useState('');

    const { postGetMembers, postGetAllMainCate, postGetMailTemplates, getAdminInfo, getAdminInfos } = useApiAdvisorySystem();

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
        { accessor: '', title: '전체' },
        { accessor: 'Y', title: '기업' },
        { accessor: 'N', title: '전문가' },
    ];

    const colsSearch = [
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

    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchMembersData = async () => {
        let reqDTO: GetMembersRequestDTO = {
            isCompany: fixedFilters.isCompany,
            memberId: fixedFilters.memberId,
            name: fixedFilters.name,
            email: fixedFilters.email,
            sortNm: fixedFilters.sortNm,
            sort: fixedFilters.sort,
            mainCateInfoList: fixedFilters.mainCateList,
        };

        try {
            const response = await postGetMembers(reqDTO, page - 1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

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
    };

    const handleMembersSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchMembersData();
        handleInitMainCateList();
        setCheckedMainCateList([]);
        setCheckedSubCateList([]);
    };

    const handleInitMainCateList = () => {
        setMainCateList([]);
    };

    const handleSetMainCateList = () => {
        checkedSubCateList.forEach((item) => {
            if (checkedMainCateList.includes(item.mainCateId)) {
                const existingMainCate = mainCateList.find((mainCate) => mainCate.mainCateId === item.mainCateId);
                if (existingMainCate) {
                    existingMainCate.subCateInfoList.push({ subCateId: item.subCateId });
                } else {
                    setMainCateList((prev) => [...prev, { mainCateId: item.mainCateId, subCateInfoList: [{ subCateId: item.subCateId }] }]);
                }
            }
        });
    };

    const handleClickSendMail = async () => {
        try {
            const request: GetMailTemplatesRequestDTO = {
                isCompany: '',
                memberId: '',
                name: '',
                email: '',
                sortNm: '',
                sort: '',
                mainCateInfoList: [],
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
            console.error('Error fetching mail templates', error);
        }
        setModal(true);
    };

    const handleTemplateChange = (event) => {
        const selectedTemplateId = event.target.value;
        const selected = mailTemplates.find((template) => template.mailTemplateId === Number(selectedTemplateId));
        setSelectedTemplate(selected);
    };
    const handleChange = (e) => {
        setSelectedEmail(e.target.value);
    };

    const handleCloseSendMail = () => {
        setModal(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleMembersSearch();
        }
    };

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
                        <div className="w-full rounded-lg bg-white shadow-md dark:bg-gray-800">
                            <div className="space-y-6 p-6">
                                {/* 기본 검색 영역 */}
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                    {/* 구분 선택 */}
                                    <div className="search-field-container">
                                        <label className="mb-2 block text-sm font-semibold">구분</label>
                                        <select
                                            className="form-select w-full rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
                                            value={filters.isCompany}
                                            onChange={(e) => setFilters({ ...filters, isCompany: e.target.value })}
                                        >
                                            {colsIsComp.map((col, i) => (
                                                <option key={i} value={col.accessor}>
                                                    {col.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* 정렬 기준 */}
                                    <div className="search-field-container">
                                        <label className="mb-2 block text-sm font-semibold">정렬 기준</label>
                                        <select
                                            className="form-select w-full rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
                                            value={filters.sortNm}
                                            onChange={(e) => setFilters({ ...filters, sortNm: e.target.value })}
                                        >
                                            {colsSortNm.map((col, i) => (
                                                <option key={i} value={col.accessor}>
                                                    {col.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* 정렬 방식 */}
                                    <div className="search-field-container">
                                        <label className="mb-2 block text-sm font-semibold">정렬 방식</label>
                                        <select
                                            className="form-select w-full rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
                                            value={filters.sort}
                                            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                                        >
                                            {colsSort.map((col, i) => (
                                                <option key={i} value={col.accessor}>
                                                    {col.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* 검색 입력 필드
                                <div className="space-y-4">
                                    {colsSearch.map((col, index) => (
                                        <div key={index} className="search-field-container">
                                            <label className="block text-sm font-semibold mb-2">{col.title}</label>
                                            <input
                                                type="text"
                                                className="form-input w-full rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
                                                value={filters[col.accessor.toLowerCase()]}
                                                onChange={(e) => setFilters({ ...filters, [col.accessor.toLowerCase()]: e.target.value })}
                                                placeholder={`${col.title} 입력`}
                                            />
                                        </div>
                                    ))}
                                </div> */}

                                <div className="flex flex-col gap-4">
                                    {colsSearch.map((col, index) => (
                                        <div className="flex items-center">
                                            <label className="w-32 text-sm font-medium">{col.title}</label>
                                            <input
                                                type="text"
                                                className="form-input flex-1"
                                                value={filters[col.accessor.toLowerCase()]}
                                                onChange={(e) => setFilters({ ...filters, [col.accessor.toLowerCase()]: e.target.value })}
                                                placeholder={`${col.title} 입력`}
                                                onKeyPress={handleKeyPress}
                                            />
                                        </div>
                                    ))}
                                </div>

                                {/* 활동분야 선택 */}
                                <div className="flex items-center">
                                    <label className="w-32 pt-2 text-sm font-medium">활동분야</label>
                                    <div className="flex-1">
                                        <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
                                            <div className="flex flex-wrap gap-4">
                                                {allMainCateList?.map((item, index) => (
                                                    <label key={index} className="flex cursor-pointer items-center rounded-md p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-600">
                                                        <input
                                                            type="checkbox"
                                                            className="form-checkbox h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                            checked={filters.mainCateList.some((mainCate) => mainCate.mainCateId === item.mainCateCd)}
                                                            onChange={(e) => {
                                                                const updatedMainCateList = e.target.checked
                                                                    ? [...filters.mainCateList, { mainCateId: item.mainCateCd, subCateInfoList: [] }]
                                                                    : filters.mainCateList.filter((mainCate) => mainCate.mainCateId !== item.mainCateCd);

                                                                setFilters((prev) => ({
                                                                    ...prev,
                                                                    mainCateList: updatedMainCateList,
                                                                }));
                                                            }}
                                                        />
                                                        <span className="ml-2 text-sm">{item.mainCateNm}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        {/* 서브 카테고리 선택 */}
                                        {filters.mainCateList.length > 0 && (
                                            <div className="mt-4 space-y-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
                                                {allMainCateList
                                                    ?.filter((mainCate) => filters.mainCateList.some((item) => item.mainCateId === mainCate.mainCateCd))
                                                    .map((mainCate, index) => (
                                                        <div key={index} className="space-y-2">
                                                            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">{mainCate.mainCateNm} 세부 항목</h4>
                                                            <div className="flex flex-wrap gap-4 pl-4">
                                                                {mainCate.subCateList.map((subCate, subIndex) => (
                                                                    <label
                                                                        key={subIndex}
                                                                        className="flex cursor-pointer items-center rounded-md p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-600"
                                                                    >
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-checkbox h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                                            checked={
                                                                                filters.mainCateList
                                                                                    .find((item) => item.mainCateId === mainCate.mainCateCd)
                                                                                    ?.subCateInfoList.some((sub) => sub.subCateId === subCate.subCateCd) || false
                                                                            }
                                                                            onChange={(e) => {
                                                                                const mainCateIndex = filters.mainCateList.findIndex((item) => item.mainCateId === mainCate.mainCateCd);

                                                                                const updatedMainCateList = [...filters.mainCateList];
                                                                                if (mainCateIndex !== -1) {
                                                                                    if (e.target.checked) {
                                                                                        updatedMainCateList[mainCateIndex].subCateInfoList.push({
                                                                                            subCateId: subCate.subCateCd,
                                                                                        });
                                                                                    } else {
                                                                                        updatedMainCateList[mainCateIndex].subCateInfoList = updatedMainCateList[mainCateIndex].subCateInfoList.filter(
                                                                                            (sub) => sub.subCateId !== subCate.subCateCd
                                                                                        );
                                                                                    }
                                                                                }

                                                                                setFilters((prev) => ({
                                                                                    ...prev,
                                                                                    mainCateList: updatedMainCateList,
                                                                                }));
                                                                            }}
                                                                        />
                                                                        <span className="ml-2 text-sm">{subCate.subCateNm}</span>
                                                                    </label>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* 버튼 영역 */}
                                <div className="flex justify-end gap-3 pt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger flex items-center gap-2 rounded-lg px-6 py-2"
                                        onClick={() => {
                                            setFilters(defaultFilters);
                                            handleMembersSearch();
                                        }}
                                    >
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary flex items-center gap-2 rounded-lg px-6 py-2" onClick={handleMembersSearch}>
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
                    <DataTable<Members>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={membersList}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'memberId',
                                title: '아이디',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '이름',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'email',
                                title: '이메일',
                                width: 125,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'createdDate',
                                title: '상태',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div className="text-center">{`${row.createdDate.split('T')[0]} ${row.createdDate.split('T')[1].split('.')[0]}`}</div>,
                            },
                            {
                                accessor: 'activate',
                                title: '선택',
                                width: 50,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex items-center justify-center">
                                        <label className="tta-checkbox">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 cursor-pointer"
                                                checked={checkedMembers.some((member) => member.memberId === row.memberId)}
                                                onChange={() => {
                                                    if (checkedMembers.some((member) => member.memberId === row.memberId)) {
                                                        setCheckedMembers(checkedMembers.filter((member) => member !== row));
                                                    } else {
                                                        setCheckedMembers([...checkedMembers, row]);
                                                    }
                                                }}
                                            />
                                            <span className="tta-checkbox--checkmark"></span>
                                        </label>
                                    </div>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setPage(1);
                                else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setPage(page - 1);
                                else if (control === 'next') setPage(page + 1);
                            },
                        })}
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
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                    <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => handleCloseSendMail()}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div>
                                    <form className="py-4 sm:py-6">
                                        {/* Form Groups */}
                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:w-32">보낸 메일:</span>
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
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:w-32">발송 폼:</span>
                                                <select className="form-select w-full flex-1" onChange={handleTemplateChange}>
                                                    {mailTemplates.map((template) => (
                                                        <option key={template.mailTemplateId} value={template.mailTemplateId}>
                                                            {template.title}
                                                        </option>
                                                    ))}
                                                </select>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:w-32">폼 제목:</span>
                                                <textarea className="form-input h-[2.3rem] w-full flex-1" value={selectedTemplate ? selectedTemplate.content : ''} readOnly />
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-start">
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:w-32">발송 타입:</span>
                                                <div className="flex flex-wrap items-center">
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
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:w-32">발송 대상:</span>
                                                <span>0명</span>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:w-32">발송 일자:</span>
                                                <div className="flex w-full flex-col gap-2 sm:flex-1 sm:flex-row">
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{
                                                            dateFormat: 'Y-m-d',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            static: true,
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
                                                <span className="mb-2 w-full whitespace-nowrap sm:mb-0 sm:mt-2 sm:w-32">첨부:</span>
                                                <div className="w-full flex-1">
                                                    <div className="mb-2 flex flex-wrap items-center gap-2 sm:flex-nowrap">
                                                        <input type="text" className="form-input flex-1" placeholder="파일 선택" readOnly />
                                                        <div className="flex w-full gap-2 sm:w-auto">
                                                            <button type="button" className="btn btn-success w-full p-2 sm:w-auto">
                                                                +
                                                            </button>
                                                            <button type="button" className="btn btn-danger w-full p-2 sm:w-auto">
                                                                -
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-gray-500">선택된 파일 없음</div>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                                            <button type="button" className="btn w-full bg-primary text-white sm:w-auto sm:min-w-[100px]">
                                                발송
                                            </button>
                                            <button type="button" className="btn w-full bg-gray-400 text-white sm:w-auto sm:min-w-[100px]" onClick={() => handleCloseSendMail()}>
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

                .search-field-container {
                    @apply transition-all duration-300;
                }

                .form-checkbox:checked {
                    background-color: #4361ee;
                    border-color: #4361ee;
                }

                .form-checkbox:focus {
                    box-shadow: 0 0 0 2px rgba(67, 97, 238, 0.3);
                }
            `}</style>
        </div>
    );
};

export default SendingMailTable;
