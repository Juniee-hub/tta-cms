'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { UserInfo, UserInfoDetail } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const cols = [
    // { accessor: 'number', title: '순번' },
    { accessor: 'name', title: '이름' },
    { accessor: 'login_id', title: 'ID' },
    { accessor: 'company', title: '소속' },
    { accessor: 'active_flag', title: '활성화 여부' },
    // { accessor: 'firstLoginDate', title: '포털 최초 접속일' },
    // { accessor: 'lastLoginDate', title: '포털 마지막 접속일' },
];

const taskTypeList = [
    { accessor: '조회', title: '조회' },
]

const defaultValue = {
    purpose: '',
    taskType: taskTypeList[0].accessor,
};

const defaultFilters = {
    keyword: '',
    searchType: cols[0].accessor,
    ttaStaffFlag: 'N',
};

// 고정 필터 추가
let fixedFilters = defaultFilters;

const MemberManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [modal2, setModal2] = useState(false);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [search, setSearch] = useState('');
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [editmode, setEditmode] = useState(false);
    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const { toast } = useToast();
    const { postUserInfos, postUserInfoDetail, postMaskedUserInfo, postUserInfoAuditLog } = useApiPortals();
    const [users, setUsers] = useState<UserInfo[]>([]);
    const [userDetail, setUserDetail] = useState<UserInfoDetail | null>(null);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const [formData, setFormData] = useState(defaultValue);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const fetchUserData = async (page: number) => {
        const requestData = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            ttaStaffFlag: fixedFilters.ttaStaffFlag,
        };

        const response = await postUserInfos(requestData, page - 1, pageSize); // Adjust API to be 0-indexed
        setUsers(response.content);
        setTotalRecords(response.totalElements);
    };


    const handleOpenUserDetail = async (loginId: string | undefined) => {
        try {
            if (!loginId) return;
            const response = await postUserInfoDetail({ loginId });
            setUserDetail(response);
        } catch (error) {
            console.error('Error fetching user detail:', error);
        }
    };

    const handleMaskUser = async (loginId: string) => {
        setShowDetailTable(true);
        setEditmode(false);
        try {
            const response = await postMaskedUserInfo({ loginId });
            setUserDetail(response);
        } catch (error) {
            console.error('Error masking user:', error);
        }
    };

    const handleOpenAuditLog = () => {
        setModal2(true);
        setFormData(defaultValue);
    };

    const handleRegisterAuditLog = async () => {

        const requestData = {
            purpose: formData.purpose,
            taskUserIp: window.location.hostname,
            targetUser: userDetail?.loginId || '',
            taskType: formData.taskType,
            siteCodeId: 2,
        };

        try {
            await postUserInfoAuditLog(requestData);
            toast({
                title: 'Audit log registered',
            });
            setModal2(false);
            setFormData(defaultValue);
            setEditmode(true);
        } catch (error) {
            console.error('Error registering audit log:', error);
        }
    };

    const handleClose = () => {
        setShowDetailTable(false);
        setUserDetail(null);
        setEditmode(false);
    };

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
            searchType: filters.searchType,
            ttaStaffFlag: filters.ttaStaffFlag,
        };

        setCurrentPage(1);
        fetchUserData(1);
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
        setCurrentPage(1);
        fetchUserData(1);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchUserData(currentPage);
            setResetfilters(false);
        } else {
            fetchUserData(currentPage);
        }
    }, [currentPage, resetfilters]);

    return (
        <div className="panel mt-6">
            {!showDetailTable ? (
                <>
                    <div className="mb-4 flex flex-wrap gap-4">
                        <button
                            type="button"
                            className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                            {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                        </button>

                        {showFilters && (
                            <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">검색 조건</label>
                                        <select
                                            className="form-select h-10 w-[150px] rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark"
                                            value={filters.searchType}
                                            onChange={(e) => setFilters({ ...filters, searchType: e.target.value })}
                                        >
                                            {cols.map((col, i) => (
                                                <option key={i} value={col.accessor}>
                                                    {col.title}
                                                </option>
                                            ))}
                                        </select>
                                        <input
                                            type="text"
                                            className="form-input flex-1 ml-2 h-10"
                                            value={filters.keyword}
                                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="검색어 입력"
                                        />
                                    </div>

                                    <div className="flex justify-end gap-2 mt-4">
                                        <button
                                            type="button"
                                            className="btn btn-outline-danger"
                                            onClick={resetFilters}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                            초기화
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={handleSearch}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                            </svg>
                                            검색
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="detail-table">
                        <DataTable<UserInfo>
                            className="table-hover whitespace-nowrap"
                            withTableBorder={true}
                            withColumnBorders
                            striped
                            highlightOnHover
                            records={users}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                {
                                    accessor: 'rowNum',
                                    title: '순번',
                                    width: 100,
                                    textAlign: 'center',
                                    // render: (_: UserInfo, index: number) => <span>{users.length - index}</span>,
                                },
                                {
                                    accessor: 'loginId',
                                    title: 'ID',
                                    width: 100,
                                    hidden: hideCols.includes('number'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'name',
                                    title: '이름',
                                    width: 100,
                                    textAlign: 'center',
                                    render: (record: UserInfo) => (
                                        <div className="flex justify-center">
                                            <button onClick={() => handleMaskUser(record.loginId)} className="w-full text-center text-blue-500 underline">
                                                {record.name}
                                            </button>
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'company',
                                    title: '소속',
                                    width: 100,
                                    hidden: hideCols.includes('company'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'activeFlag',
                                    title: '활성화 여부',
                                    width: 100,
                                    hidden: hideCols.includes('activationStatus'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'createdDate',
                                    title: '포털 최초 접속일',
                                    width: 100,
                                    textAlign: 'center',
                                    hidden: hideCols.includes('firstLoginDate'),
                                    render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
                                },
                                {
                                    accessor: 'lastLoginDate',
                                    title: '포털 마지막 접속일',
                                    width: 100,
                                    hidden: hideCols.includes('lastLoginDate'),
                                    textAlign: 'center',
                                    render: (row) => row.lastLoginDate?.split('T')[0].split(' ')[0],
                                },
                            ]}
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={currentPage}
                            onPageChange={setCurrentPage}
                            minHeight={250}
                            paginationWithEdges
                            paginationActiveBackgroundColor="blue"
                            getPaginationControlProps={(control) => ({
                                onClick: () => {
                                    if (control === 'first') setCurrentPage(1);
                                    else if (control === 'last') setCurrentPage(Math.ceil(totalRecords / pageSize));
                                    else if (control === 'previous') setCurrentPage(currentPage - 1);
                                    else if (control === 'next') setCurrentPage(currentPage + 1);
                                }
                            })}
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="mx-auto max-w-screen-lg rounded-md bg-white p-6">
                        {/* Section 1 */}
                        <div className="mb-6">
                            <h2 className="mb-4 text-lg font-semibold">TTA 통합회원정보</h2>
                            <div className="grid grid-cols-8 gap-4 rounded bg-[#dde7ee] p-6">
                                <label className="flex items-center">회원ID</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" defaultValue={userDetail?.loginId} readOnly />

                                <label className="flex items-center">성명</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" defaultValue={userDetail?.username} readOnly />

                                <label className="flex items-center">이메일</label>
                                <input type="text" className={`col-span-7 rounded-md border border-gray-300 p-2 ${editmode ? 'bg-white' : 'bg-gray-300'}`} readOnly defaultValue={userDetail?.email} />

                                <label className="flex items-center">업종</label>
                                <input
                                    type="text"
                                    className={`col-span-7 rounded-md border border-gray-300 p-2 ${editmode ? 'bg-white' : 'bg-gray-300'}`}
                                    readOnly
                                    defaultValue={userDetail?.industry}
                                />

                                <label className="flex items-center">업무분야</label>
                                <input
                                    type="text"
                                    className={`col-span-7 rounded-md border border-gray-300 p-2 ${editmode ? 'bg-white' : 'bg-gray-300'}`}
                                    readOnly
                                    defaultValue={userDetail?.bizCategory}
                                />
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div className="mb-6 ">
                            <h2 className="mb-4 text-lg font-semibold">표준화 포탈 회원정보</h2>
                            <div className="grid grid-cols-8 gap-4 rounded bg-[#dde7ee] p-6">
                                <label className="flex items-center">연락처</label>
                                <input
                                    type="text"
                                    className={`col-span-7 rounded-md border border-gray-300 p-2 ${editmode ? 'bg-white' : 'bg-gray-300'}`}
                                    readOnly
                                    value={userDetail?.telephoneHead ? `${userDetail?.telephoneHead} - ${userDetail?.telephoneMid} - ${userDetail?.telephoneTail}` : ''}
                                />

                                <label className="flex items-center">소속</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" defaultValue={userDetail?.company} readOnly />

                                <label className="flex items-center">부서</label>
                                <input
                                    type="text"
                                    className={`col-span-7 rounded-md border border-gray-300 p-2 ${editmode ? 'bg-white' : 'bg-gray-300'}`}
                                    readOnly
                                    defaultValue={userDetail?.department}
                                />

                                <label className="flex items-center">직위</label>
                                <input
                                    type="text"
                                    className={`col-span-7 rounded-md border border-gray-300 p-2 ${editmode ? 'bg-white' : 'bg-gray-300'}`}
                                    readOnly
                                    defaultValue={userDetail?.position}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <div>
                                <div className="flex items-end justify-center gap-4">
                                    {/* <button type="button" onClick={() => handleOpenUserDetail(userDetail?.loginId)} className="btn btn-grey">
                                        가득한
                                    </button> */}
                                    <button type="button" onClick={handleOpenAuditLog} className="btn btn-dark">
                                        마스킹 해제
                                    </button>
                                </div>
                                <Transition appear show={modal2} as={Fragment}>
                                    <Dialog
                                        as="div"
                                        open={modal2}
                                        onClose={() => {
                                            setModal2(false);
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
                                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                        <div className="flex items-center justify-center bg-[#fbfbfb] py-12 dark:bg-[#121c2c]">
                                                            <h5 className="text-center text-lg font-bold">개인정보 열람 사유 입력</h5>
                                                        </div>
                                                        <div className="grid h-40 grid-cols-12 gap-px rounded-md border border-gray-300">
                                                            <div className="col-span-2 flex items-center justify-center border-r bg-gray-100 p-2 text-center text-sm font-semibold">작업유형</div>
                                                            <div className="col-span-10 bg-white p-2">
                                                                <select
                                                                    name="taskType"
                                                                    className="w-full rounded border p-2 focus:outline-none"
                                                                    value={formData.taskType}
                                                                    onChange={(e) => setFormData({ ...formData, taskType: e.target.value })}
                                                                >
                                                                    {taskTypeList.map((type) => (
                                                                        <option key={type.accessor} value={type.accessor}>
                                                                            {type.title}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                            <div className="col-span-2 flex items-center justify-center border-r bg-gray-100 p-2 text-center text-sm font-semibold">열람사유</div>
                                                            <div className="col-span-10 bg-white p-2">
                                                                <textarea
                                                                    name="purpose"
                                                                    placeholder="텍스트 입력"
                                                                    className="h-full w-full resize-none rounded border p-2 focus:outline-none"
                                                                    value={formData.purpose}
                                                                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="my-10 flex items-center justify-center pr-2">
                                                            <button
                                                                type="button"
                                                                className="btn btn-dark"
                                                                onClick={() => {
                                                                    handleRegisterAuditLog();
                                                                    handleOpenUserDetail(userDetail?.loginId);
                                                                }}
                                                                disabled={formData.purpose === ''}
                                                            >
                                                                완료
                                                            </button>
                                                        </div>
                                                    </Dialog.Panel>
                                                </Transition.Child>
                                            </div>
                                        </div>
                                    </Dialog>
                                </Transition>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-2">
                        <button type="button" className="btn btn-outline-dark" onClick={handleClose}>
                            목록
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default MemberManagerListTable;
