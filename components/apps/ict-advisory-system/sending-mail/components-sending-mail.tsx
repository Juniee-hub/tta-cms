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
import Select from 'react-select';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMembersResponse, Members, GetAllMainCateResponse } from '@/types/advisorySystem/types';
import { GetMembersRequestDTO, GetAllMainCateRequestDTO, GetMailTemplatesRequestDTO } from '@/types/advisorySystem/parameters';
import { FormField } from '@/components/common/form/FormField';
import { DatePickerFilter } from '@/components/common/search/datepicker-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { selectStyles } from '@/utils/select';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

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

    const options = [
        { label: '선택', value: 'select' },
        { label: '옵션 1', value: 'option1' },
        { label: '옵션 2', value: 'option2' },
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

    const columns = [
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
                <div className="flex h-full items-center justify-center">
                    <label className="tta-checkbox flex h-6 w-6 items-center justify-between">
                        <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 cursor-pointer appearance-none rounded-md border border-gray-400 checked:border-transparent checked:bg-blue-500"
                            checked={checkedMembers.some((member) => member.memberId === row.memberId)}
                            onChange={() => {
                                if (checkedMembers.some((member) => member.memberId === row.memberId)) {
                                    setCheckedMembers(checkedMembers.filter((member) => member.memberId !== row.memberId));
                                } else {
                                    setCheckedMembers([...checkedMembers, row]);
                                }
                            }}
                        />
                        <span className="tta-checkbox--checkmark absolute top-0.5"></span>
                    </label>
                </div>
            ),
        },
    ];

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

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchMembersData();
    };

    const handleSearch = () => {
        fixedFilters = {
            isCompany: filters.isCompany,
            memberId: filters.memberId,
            name: filters.name,
            email: filters.email,
            sortNm: filters.sortNm,
            sort: filters.sort,
            mainCateList: filters.mainCateList,
        };

        if (page === 1) {
            fetchMembersData();
        } else {
            setPage(1);
        }
    };

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* 구분 선택 */}
                        <div className="search-field-container">
                            <label className="mb-2 block font-bold">구분</label>
                            <Select
                                className="tta-select"
                                classNamePrefix="react-select"
                                options={[
                                    { label: '전체', value: '전체' },
                                    { label: '기업', value: 'Y' },
                                    { label: '전문가', value: 'N' },
                                ]}
                                placeholder={''}
                                components={{ IndicatorSeparator: () => null }}
                                onChange={(selectedOption) => setFilters({ ...filters, isCompany: selectedOption ? selectedOption.value : '' })}
                                styles={selectStyles}
                                value={options.find((option) => option.value === filters.isCompany)} // Ensure the selected value matches
                                menuPosition="fixed"
                            />
                        </div>

                        {/* 정렬 기준 */}
                        <div className="search-field-container">
                            <label className="mb-2 block font-bold">정렬 기준</label>
                            <Select
                                className="tta-select"
                                classNamePrefix="react-select"
                                options={[
                                    { label: '전체', value: '전체' },
                                    { label: '가입일시', value: 'createdDate' },
                                    { label: '아이디', value: 'memberId' },
                                    { label: '이름', value: 'name' },
                                    { label: 'email', value: 'email' },
                                ]}
                                placeholder={''}
                                components={{ IndicatorSeparator: () => null }}
                                onChange={(selectedOption) => setFilters({ ...filters, sortNm: selectedOption ? selectedOption.value : '' })}
                                styles={selectStyles}
                                value={options.find((option) => option.value === filters.sortNm)} // Ensure the selected value matches
                                menuPosition="fixed"
                            />
                        </div>

                        {/* 정렬 방식 */}
                        <div className="search-field-container">
                            <label className="mb-2 block font-bold">정렬 방식</label>
                            <Select
                                className="tta-select"
                                classNamePrefix="react-select"
                                options={[
                                    { label: '전체', value: '전체' },
                                    { label: '오름차순', value: 'asc' },
                                    { label: '내림차순', value: 'desc' },
                                ]}
                                placeholder={''}
                                components={{ IndicatorSeparator: () => null }}
                                onChange={(selectedOption) => setFilters({ ...filters, sort: selectedOption ? selectedOption.value : '' })}
                                styles={selectStyles}
                                value={options.find((option) => option.value === filters.sort)} // Ensure the selected value matches
                                menuPosition="fixed"
                            />
                        </div>
                    </div>

                    <TextFilter label="아이디" value={filters.memberId} onChange={(value) => setFilters({ ...filters, memberId: value })} placeholder="" onKeyPress={handleKeyPress} />

                    <TextFilter label="이름" value={filters.name} onChange={(value) => setFilters({ ...filters, name: value })} placeholder="" onKeyPress={handleKeyPress} />

                    <TextFilter label="email" value={filters.email} onChange={(value) => setFilters({ ...filters, email: value })} placeholder="" onKeyPress={handleKeyPress} />

                    <div className="flex items-center gap-4">
                        <label className="w-[6.25rem] pt-2 font-bold">활동분야</label>
                        <div className="w-full flex-1">
                            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
                                <div className="flex flex-wrap gap-4 md:gap-6">
                                    {allMainCateList?.map((item, index) => (
                                        <label key={index} className="tta-checkbox">
                                            {item.mainCateNm}
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 cursor-pointer"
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

                                            <span className="tta-checkbox--checkmark"></span>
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
                                                <div className="flex flex-wrap gap-4 md:gap-6">
                                                    {mainCate.subCateList.map((subCate, subIndex) => (
                                                        <label key={subIndex} className="tta-checkbox">
                                                            {subCate.subCateNm}
                                                            <input
                                                                type="checkbox"
                                                                className="h-4 w-4 cursor-pointer"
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
                                                            <span className="tta-checkbox--checkmark"></span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            )}
                        </div>
                    </div>
                </SearchFilter>

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => handleClickSendMail()}>
                        메일발송예약
                    </button>
                </div>

                <DataTableWrapper columns={columns} data={membersList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleCloseSendMail} />
                                    <ModalTitle title="메일발송예약" />
                                    {/* <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => handleCloseSendMail()}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div> */}
                                    <form className="px-4 pt-4">
                                        {/* Form Groups */}
                                        <FormField.Select
                                            label="보낸 메일:"
                                            name="type"
                                            options={adminInfos.map((admin) => ({
                                                label: admin.email,
                                                value: admin.name,
                                            }))}
                                            value={selectedEmail}
                                            onChange={handleChange}
                                        />{' '}
                                        <FormField.Select
                                            label="발송 폼:"
                                            name="type"
                                            options={mailTemplates.map((template) => ({
                                                label: template.mailTemplateId,
                                                value: template.title,
                                            }))}
                                            // value={template?.mailTemplateId}
                                            onChange={handleTemplateChange}
                                        />
                                        <FormField.TextArea
                                            label="폼 제목:"
                                            id="content"
                                            value={selectedTemplate ? selectedTemplate.content : ''}
                                            maxLength={300}
                                            placeholder="공지 직접입력 시 사용, 웹 에디터"
                                            readOnly
                                        />
                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-start">
                                                <span className="mb-2 w-[6.25rem] whitespace-nowrap sm:mb-0">발송 타입:</span>
                                                <div className="flex flex-wrap items-center gap-4">
                                                    <label className="tta-radio">
                                                        <input type="radio" name="sendType" className="form-radio" />
                                                        <span className="tta-radio--checkmark"></span>
                                                        <span className="ml-2">개별발송</span>
                                                    </label>
                                                    <label className="tta-radio">
                                                        <input type="radio" name="sendType" className="form-radio" />
                                                        <span className="tta-radio--checkmark"></span>
                                                        <span className="ml-2">동보발송</span>
                                                    </label>
                                                </div>
                                            </label>
                                        </div>
                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-center">
                                                <span className="mb-2 w-[6.25rem] whitespace-nowrap sm:mb-0">발송 대상:</span>
                                                <span>0명</span>
                                            </label>
                                        </div>
                                        <div className="flex w-full flex-col gap-2 sm:flex-1 sm:flex-row">
                                            <DatePickerFilter
                                                label="발송 일자:"
                                                value={selectedDate ? selectedDate.toISOString() : ''}
                                                onChange={(dateString) => setSelectedDate(new Date(dateString))}
                                            />
                                            <div className="flex gap-2">
                                                <Select
                                                    className="tta-select"
                                                    classNamePrefix="react-select"
                                                    options={[{ label: '선택', value: 'select' }]}
                                                    placeholder={''}
                                                    components={{ IndicatorSeparator: () => null }}
                                                    onChange={handleChange}
                                                    styles={selectStyles}
                                                    defaultValue={options[0]}
                                                    // isDisabled={true}
                                                    menuPosition="fixed"
                                                />{' '}
                                                <Select
                                                    className="tta-select"
                                                    classNamePrefix="react-select"
                                                    options={[{ label: '선택', value: 'select' }]}
                                                    placeholder={''}
                                                    components={{ IndicatorSeparator: () => null }}
                                                    onChange={handleChange}
                                                    styles={selectStyles}
                                                    defaultValue={options[0]}
                                                    // isDisabled={true}
                                                    menuPosition="fixed"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <FormField.Input label="파일 선택" maxLength={100} readOnly className="w-full" />

                                            <div className="flex gap-2">
                                                <button type="button" className="tta-btn tta-btn--md tta-btn-primary">
                                                    +
                                                </button>
                                                <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary">
                                                    -
                                                </button>
                                            </div>
                                        </div>
                                        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary">
                                                발송
                                            </button>
                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSendMail()}>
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
