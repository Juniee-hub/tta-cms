'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPlus from '@/components/icon/icon-plus';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { UserInfo, UserInfoDetail } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { set } from 'lodash';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const rowData2 = [
    { turn: 1, name: '김표준', department: '부서', point: '직위' },
    { turn: 2, name: '김표준', department: '부서', point: '직위' },
    { turn: 3, name: '김표준', department: '부서', point: '직위' },
    { turn: 4, name: '김표준', department: '부서', point: '직위' },
    { turn: 5, name: '김표준', department: '부서', point: '직위' },
    { turn: 6, name: '김표준', department: '부서', point: '직위' },
];

type RowData = {
    number: number;
    id: string;
    name: string;
    email: string;
    organization: string;
    department: string;
    position: string;
    activationStatus: string;
    lastLoginDate: string;
};

const defaultValue = {
    targetLoginId: '',
    ttaStaffFlag: 'Y',
    name: '',
    department: undefined,
    position: undefined,
    company: undefined,
};

const defaultFilters = {
    keyword: '',
};

// 고정 필터 추가
let fixedFilters = defaultFilters;

const TTAStaffManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);

    const [search, setSearch] = useState('');
    const [search2, setSearch2] = useState('');

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const { toast } = useToast();
    const { postUserInfos, postUserInfosAll, postUserInfoDetail, postUserDelete, postUpdateUserInfo } = useApiPortals();
    const [users, setUsers] = useState<UserInfo[]>([]);
    const [usersFlagN, setUsersFlagN] = useState<UserInfo[]>([]);
    const [loginId, setLoginId] = useState('');

    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const [formData, setFormData] = useState<any>(defaultValue);

    const cols = [
        // { accessor: 'number', title: '순번' },
        { accessor: 'name', title: '이름' },
        // { accessor: 'login_id', title: 'ID' },
        // { accessor: 'email', title: '이메일' },
        // { accessor: 'organization', title: '소속' },
        { accessor: 'department', title: '부서' },
        { accessor: 'position', title: '직위' },
        { accessor: 'active_flag', title: '활성화 여부' },
        // { accessor: 'lastLoginDate', title: '마지막 접속일' },
    ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const cols2 = [
        { accessor: 'name', title: '이름' },
        { accessor: 'department', title: '부서' },
        { accessor: 'position', title: '직위' },
        // { accessor: 'turn', title: '순번' },
    ];
    const [searchtype2, setSearchType2] = useState<any>(cols2[0].accessor);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const [showModalFilters, setShowModalFilters] = useState(true);  // 모달용 필터 상태 추가

    const fetchUserData = async (page: number, searchType = searchtype, keyword = search) => {
        setSelectedUsers([]); // 초기화
        if (search === null) {
            setSearchType(null);
        }

        const requestData = {
            searchType: searchType,
            keyword: keyword,
            ttaStaffFlag: 'Y',
        };

        const response = await postUserInfos(requestData, page - 1, pageSize); // Adjust API to be 0-indexed
        setUsers(response.content);
        setTotalRecords(response.totalElements);
    };

    const handleDeleteUser = async () => {
        const requestData = {
            targetLoginId: loginId,
        };

        await postUserDelete(requestData);
        toast({
            title: 'User deleted successfully',
        });
        setModalDel(false);
        fetchUserData(currentPage);
    };

    // useEffect(() => {
    //     setCurrentPage(1); // Reset về trang đầu khi search thay đổi
    //     fetchUserData(1, searchtype, search);
    // }, [searchtype, search]);

    useEffect(() => {
        fetchUserData(currentPage, searchtype, search);
    }, [currentPage]);

    // useEffect(() => {
    //     fetchUserData(currentPage);
    // }, [currentPage]);

    const handleOpenListNone = async (searchType = searchtype, keyword = search) => {
        if (search === null) {
            setSearchType(null);
        }

        setModal2(true);
        const requestData = {
            searchType: searchType,
            keyword: keyword,
            ttaStaffFlag: 'N',
        };

        try {
            const response = await postUserInfosAll(requestData);
            setUsersFlagN(response.content);
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateUser = async () => {
        const requestData = {
            targetLoginId: formData.targetLoginId,
            ttaStaffFlag: formData.ttaStaffFlag,
            department: formData.department,
            position: formData.position,
        };

        await postUpdateUserInfo(requestData);
        toast({
            title: 'User updated successfully',
        });
        setModal3(false);
        fetchUserData(currentPage);
        setFormData(defaultValue);
    };

    const handleUpdateUser_To_ttaStaffFlag_Y = async (selectedUsers) => {
        if (!selectedUsers || selectedUsers.length === 0) return handleBackToList();

        try {
            for (let user of selectedUsers) {
                const requestData = {
                    targetLoginId: user.loginId,
                    ttaStaffFlag: 'Y',
                    department: user.department,
                    position: user.position,
                };

                await postUpdateUserInfo(requestData);
            }

            toast({
                title: 'Users updated successfully',
            });
            setModal2(false);
            setCurrentPage(1);
            fetchUserData(currentPage);
            setSelectedUsers([]); // 초기화
            setFormData(defaultValue);
        } catch (error) {
            console.error('Error updating users:', error);
            handleBackToList();
        }
    };

    const openUserDetail = async (loginId: string) => {
        setModal3(true);
        try {
            const response = await postUserInfoDetail({ loginId });
            setFormData({
                targetLoginId: response.loginId,
                ttaStaffFlag: 'Y',
                name: response.username,
                department: response.department,
                position: response.position,
                company: response.company,
            });
        } catch (error) {
            console.error('Error fetching user detail:', error);
        }
    };

    // 체크박스 클릭 이벤트
    const [selectedUsers, setSelectedUsers] = useState<{ loginId: string; department: string; position: string }[]>([]);
    const handleCheckboxChange = (user: UserInfo) => {
        setSelectedUsers((prevSelectedUsers) =>
            prevSelectedUsers.some((item) => item.loginId === user.loginId)
                ? prevSelectedUsers.filter((item) => item.loginId !== user.loginId)
                : [...prevSelectedUsers, { loginId: user.loginId, department: user.department, position: user.position }]
        );
    };

    // 등록 버튼 클릭 이벤트
    const handleBackToList = () => {
        setSelectedUsers([]); // 초기화
        setModal2(false); // 모달 닫기
    };

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
        };

        setCurrentPage(1);
        fetchUserData(1, searchtype, filters.keyword);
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
        fetchUserData(1, searchtype, '');
    };

    return (
        <div className="panel mt-6">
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
                                        value={searchtype}
                                        onChange={(e) => setSearchType(e.target.value)}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="text"
                                        className="form-input flex-1 ml-2"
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

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white hover:bg-blue-600" onClick={() => handleOpenListNone(searchtype, filters.keyword)}>
                        등록
                    </button>
                    <Transition appear show={modal2} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal2}
                            onClose={() => {
                                setModal2(false);
                                setSelectedUsers([]);
                                setSearch2('');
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                            <div className="flex items-center justify-center py-12 dark:bg-[#121c2c]">
                                                <h5 className="text-center text-lg font-bold">
                                                    TTA 직원 검색 모달 <br />
                                                    (통합홈페이지 계정 검색)
                                                </h5>
                                            </div>
                                            <div className="mb-4 flex flex-wrap gap-4">
                                                <button
                                                    type="button"
                                                    className={`btn ${showModalFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                                                    onClick={() => setShowModalFilters(!showModalFilters)}
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                                                    </svg>
                                                    {showModalFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                                                </button>

                                                {showModalFilters && (
                                                    <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                                                        <div className="flex flex-col gap-4">
                                                            <div className="flex items-center">
                                                                <label className="w-32 text-sm font-medium">검색 조건</label>
                                                                <select
                                                                    className="form-select h-10 w-[150px] rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark"
                                                                    value={searchtype2}
                                                                    onChange={(e) => setSearchType2(e.target.value)}
                                                                >
                                                                    {cols2.map((col, i) => (
                                                                        <option key={i} value={col.accessor}>
                                                                            {col.title}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1 ml-2"
                                                                    placeholder="검색어 입력"
                                                                    value={search2}
                                                                    onChange={(e) => setSearch2(e.target.value)}
                                                                    onKeyPress={(e) => {
                                                                        if (e.key === 'Enter') {
                                                                            handleOpenListNone(searchtype2, search2);
                                                                        }
                                                                    }}
                                                                />
                                                            </div>

                                                            <div className="flex justify-end gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-danger"
                                                                    onClick={() => {
                                                                        setSearch2('');
                                                                        setSearchType2(cols2[0].accessor);
                                                                        handleOpenListNone(cols2[0].accessor, '');
                                                                    }}
                                                                >
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                                    </svg>
                                                                    초기화
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={() => handleOpenListNone(searchtype2, search2)}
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
                                            <div className="datatables">
                                                <DataTable<UserInfo>
                                                    className="table-hover whitespace-nowrap"
                                                    records={usersFlagN.map((user, i) => ({ ...user, number: i + 1 }))}
                                                    noRecordsText="등록된 데이터가 없습니다."
                                                    columns={[
                                                        {
                                                            accessor: 'checkbox',
                                                            title: '선택',
                                                            width: 70,
                                                            textAlign: 'center',
                                                            render: (record: UserInfo) => (
                                                                <div className="flex justify-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={selectedUsers.some((item) => item.loginId === record.loginId)}
                                                                        onChange={() => handleCheckboxChange(record)}
                                                                    />
                                                                </div>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'rowNum',
                                                            title: '순번',
                                                            width: 100,
                                                            hidden: hideCols.includes('turn'),
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'loginId',
                                                            title: 'ID',
                                                            width: 150,
                                                            hidden: hideCols.includes('id'),
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'name',
                                                            title: '이름',
                                                            width: 120,
                                                            hidden: hideCols.includes('name'),
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'department',
                                                            title: '부서',
                                                            width: 120,
                                                            hidden: hideCols.includes('department'),
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'position',
                                                            title: '직위',
                                                            width: 120,
                                                            hidden: hideCols.includes('point'),
                                                            textAlign: 'center',
                                                        },
                                                    ]}
                                                    highlightOnHover
                                                    minHeight={250}
                                                    withTableBorder={true}
                                                />
                                            </div>
                                            <div className="my-4 flex items-center justify-center gap-2">
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => handleUpdateUser_To_ttaStaffFlag_Y(selectedUsers)}>
                                                    등록
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-dark gap-2"
                                                    onClick={() => {
                                                        setModal2(false);
                                                        handleBackToList();
                                                    }}
                                                >
                                                    목록
                                                </button>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
                <div className="datatables">
                    <DataTable<UserInfo>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={users.map((user, i) => ({ ...user, number: i + 1 }))}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 100,
                                hidden: hideCols.includes('number'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'loginId',
                                title: 'ID',
                                width: 150,
                                hidden: hideCols.includes('id'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '이름',
                                width: 100,
                                textAlign: 'center',
                                render: (record: UserInfo) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => openUserDetail(record.loginId)} className="w-full text-center text-blue-500 underline">
                                            {record.name}
                                        </button>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'company',
                                title: '소속',
                                width: 200,
                                hidden: hideCols.includes('company'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'department',
                                title: '부서',
                                width: 150,
                                hidden: hideCols.includes('department'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'position',
                                title: '직위',
                                width: 150,
                                hidden: hideCols.includes('position'),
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
                                accessor: 'lastLoginDate',
                                title: '포털 마지막 접속일',
                                width: 200,
                                hidden: hideCols.includes('lastLoginDate'),
                                textAlign: 'center',
                                render: (row) => row.lastLoginDate?.split('T')[0].split(' ')[0],
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                width: 150,
                                hidden: hideCols.includes('delete'),
                                textAlign: 'center',
                                render: (record: UserInfo) => (
                                    <div className="flex justify-center">
                                        <button
                                            className="btn btn-danger "
                                            onClick={() => {
                                                setModalDel(true);
                                                setLoginId(record.loginId);
                                            }}
                                        >
                                            삭제
                                        </button>
                                    </div>
                                ),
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
                    <Transition appear show={modaldel} as={Fragment}>
                        <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setModalDel(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">TTA 직원 삭제</div>
                                            <div className="p-5">
                                                <p>해당 '{loginId}'의 아이디를 직원에서 삭제하시겠습니까?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                        Cancel
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleDeleteUser}>
                                                        OK
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal3}
                            onClose={() => {
                                setModal3(false);
                                setFormData(defaultValue);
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">회원 ID</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="loginId"
                                                            value={formData.targetLoginId}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 opacity-50 focus:outline-none"
                                                        />
                                                    </div>

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">성명</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.name}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 opacity-50 focus:outline-none"
                                                        />
                                                    </div>

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">소속</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="company"
                                                            value={formData.company}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 opacity-50 focus:outline-none"
                                                            readOnly
                                                        />
                                                    </div>

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">부서</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            defaultValue={formData.department}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                                        />
                                                    </div>

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">직위</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            defaultValue={formData.position}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex justify-end gap-2">
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleUpdateUser}>
                                                        수정
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-dark gap-2"
                                                        onClick={() => {
                                                            setModal3(false);
                                                            handleBackToList();
                                                            setFormData(defaultValue);
                                                        }}
                                                    >
                                                        목록
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            </>
        </div>
    );
};

export default TTAStaffManagerListTable;
