'use client';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { AuthInfo, ManagerAuth, UserInfo, UserInfoDetail } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import Tippy from '@tippyjs/react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'tippy.js/dist/tippy.css';

const cols = [
    { accessor: 'name', title: '이름' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
}

let fixedFilters = defaultFilters;

const EmployeeAccessListTable = () => {
    const [recordsData, setRecordsData] = useState<UserInfo[]>();
    const [userDetail, setUserDetail] = useState<UserInfoDetail | null>(null);
    const [auths, setAuths] = useState<AuthInfo[]>([]);
    const [modal3, setModal3] = useState(false);
    const [checkboxState, setCheckboxState] = useState<{ [key: string]: { checked: boolean; name?: string } }>({});
    const [manageAuths, setManageAuths] = useState<ManagerAuth[]>([]);
    const [manageAuths2, setManageAuths2] = useState<ManagerAuth[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10; // Number of rows per page
    const [search, setSearch] = useState('');
    
    const [DetailPage, setDetailPage] = useState(1);
    const [DetailTotalRecords, setDetailTotalRecords] = useState(0);
    const [DeleteAuths, setDeleteAuths] = useState<number[]>([]);
    const [CreateAuths, setCreateAuths] = useState<number[]>([]);
    const { postUserInfos, postUserInfoDetail, postGetManagerAuths, postGetAuths, postDeleteManagerAuths, postCreateManagerAuths } = useApiPortals();

    const [tooltipAuthNames, setTooltipAuthNames] = useState<{ [key: string]: ManagerAuth[] }>({});

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);


    const TooltipContent = ({ managerAuths }: { managerAuths: ManagerAuth[] }) => (
        <div className="flex flex-col gap-1 bg-white p-2 text-sm text-black">
            {managerAuths.length > 0 ? managerAuths.map((auth, index) => <p key={index}>{auth.authName}</p>) : <p className="text-gray-500">권한이 없습니다.</p>}
            {/* <p className="mt-2 text-xs text-red-600">• 권한명 호버시 내부 권한 확인 가능</p>
            <p className="text-xs text-red-600">• 클릭시 해당권한 관리로 이동</p> */}
        </div>
    );

    const FetchTooltipContent = async (loginId: string) => {
        try {
            const response = await postGetManagerAuths({ targetLoginId: loginId });
            setTooltipAuthNames((prev) => ({ ...prev, [loginId]: response }));
        } catch (err) {
            console.error(err);
        }
    };

    const fetchUserData = async (page: number) => {
        const requestData = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            ttaStaffFlag: 'Y',
        };

        try {
            const response = await postUserInfos(requestData, page - 1, pageSize); // Giữ nguyên 0-indexed
            console.log('API Response:', response); // Kiểm tra API trả về gì

            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: (page - 1) * pageSize + index + 1, // Đánh số thứ tự đúng
            }));

            setRecordsData(sortedResponse);
            setTotalRecords(response.totalElements); // Đảm bảo totalRecords được cập nhật đúng
            console.log('Total Records:', response.totalElements); // Debug số bản ghi tổng
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    };

    const cols = [{ accessor: 'auth_name', title: '권한명' }];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const fetchAuths = async (page: number = DetailPage, searchType = searchtype, keyword = search) => {
        if (keyword === null) {
            setSearchType(null);
        }

        const requestData = {
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await postGetAuths(requestData, page - 1, pageSize);
            setAuths(response.content);
            setDetailTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAuths(DetailPage, searchtype, search);
        console.log('DetailPage', DetailPage);
        console.log('DetailTotalRecords', DetailTotalRecords);
        console.log('auths', auths);
    }, [DetailPage]);

    useEffect(() => {
        fetchUserData(currentPage);
    }, [currentPage]);

    const fetchDetail = async (loginId: string) => {
        try {
            const response = await postUserInfoDetail({ loginId });
            setUserDetail(response);
        } catch (err) {
            console.error(err);
        }
        try {
            const response = await postGetManagerAuths({ targetLoginId: loginId });
            setManageAuths(response);
            setManageAuths2(response);
        } catch (err) {
            console.error(err);
        }
    };

    const handleOpenDetail = async (loginId: string) => {
        setDetailPage(1);
        setSearch('');
        setSearchType(cols[0].accessor);

        await fetchDetail(loginId);
        await fetchAuths(1, '', '');
        setModal3(true);
    };

    const handleRemoveControl = (authId: number) => {
        setDeleteAuths((prev) => [...prev, authId]);
        setManageAuths2((prev) => prev.filter((auth) => auth.authId !== authId));
        setManageAuths((prev) => prev.filter((auth) => auth.authId !== authId));
    };

    const handleEditPermission = async () => {
        // Exclude items from CreateAuths in DeleteAuths
        const filteredDeleteAuths = DeleteAuths.filter((authId) => !CreateAuths.includes(authId));

        if (filteredDeleteAuths.length > 0 && userDetail?.loginId) {
            await postDeleteManagerAuths({ targetLoginId: userDetail.loginId, authIds: filteredDeleteAuths });
        }

        if (CreateAuths.length > 0 && userDetail?.loginId) {
            await postCreateManagerAuths({ targetLoginId: userDetail.loginId, authIds: CreateAuths });
        }

        setModal3(false);
        handleBackToList();
    };

    const handleBackToList = () => {
        setDeleteAuths([]);
        setCreateAuths([]);
        setManageAuths([]);
        setCheckboxState({});
    };

    useEffect(() => {
        const initialCheckboxState = {};
        manageAuths.forEach((auth) => {
            initialCheckboxState[auth.authId] = { checked: true, name: auth.authName };
        });
        setCheckboxState(initialCheckboxState);
    }, [manageAuths]);

    // useEffect(() => {
    //     const updatedManageAuths2 = Object.entries(checkboxState).map(([authId, { checked, name }]) => ({
    //         authId: parseInt(authId),
    //         authName: name,
    //         checked: checked
    //     }));
    //     setManageAuths2(updatedManageAuths2);
    // }, [checkboxState]);

    useEffect(() => {
        setManageAuths2((prev) => prev.filter((auth) => !DeleteAuths.includes(auth.authId)));
    }, [DeleteAuths]);

    useEffect(() => {
        if (checkboxState && Object.keys(checkboxState).length > 0) {
            const updatedManageAuths2 = Object.entries(checkboxState)
                .filter(([authId, { checked }]) => checked)
                .map(([authId, { name }]) => ({
                    authId: parseInt(authId),
                    authName: name || '', // name이 undefined일 경우 빈 문자열로 처리
                    checked: true
                }));
            setManageAuths2(updatedManageAuths2);
        }
    }, [checkboxState]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };
        fetchUserData(currentPage);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchUserData(currentPage);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchUserData(currentPage);
            setResetfilters(false);
        }
    }, [resetfilters]);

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
                                    <label className="w-32 text-sm font-medium">이름</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="이름 검색어 입력"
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

                {/* <h5 className="mb-5 text-lg font-semibold dark:text-white-light">
                    직원 권한 관리 <span className="text-red-500">(TTA 직원 목록)</span>
                </h5> */}
                
                <div className="datatables">
                    <DataTable<UserInfo>
                        highlightOnHover
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'loginId',
                                title: 'ID',
                                width: 100,
                                textAlign: 'center',
                            },
                            { 
                                accessor: 'name', 
                                title: '이름', 
                                width: 100,
                                textAlign: 'center'
                            },
                            { 
                                accessor: 'department', 
                                title: '소속', 
                                width: 100,
                                textAlign: 'center'
                            },
                            {
                                accessor: 'position',
                                title: '부여된 권한명',
                                width: 100,
                                textAlign: 'center',
                                render: (record: UserInfo) => (
                                    <Tippy
                                        content={<TooltipContent managerAuths={tooltipAuthNames[record.loginId] || []} />}
                                        placement="bottom"
                                        theme="custom-white"
                                        interactive
                                        onShow={(instance) => {
                                            FetchTooltipContent(record.loginId);
                                        }}
                                    >
                                        <span>
                                            <button
                                                onClick={() => handleOpenDetail(record.loginId)}
                                                className="block mx-auto text-blue-500 underline"
                                            >
                                                {record.position}
                                            </button>
                                        </span>
                                    </Tippy>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={currentPage}
                        onPageChange={setCurrentPage}
                        minHeight={250}
                        paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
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

                <Transition appear show={modal3} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal3}
                        onClose={() => {
                            setModal3(false);
                            handleBackToList();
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
                                        <>
                                            <div>
                                                <div className="mb-8 grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">회원 ID</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={userDetail?.loginId}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 opacity-50 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">성명</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={userDetail?.username}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 opacity-50 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">부서</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={userDetail?.department}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 opacity-50 focus:outline-none"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mt-4">
                                                    <h2 className="mb-2 font-semibold">선택된 권한</h2>
                                                    <div className="mb-8 h-20 rounded border border-gray-300 p-2">
                                                        {manageAuths2.length === 0 ? (
                                                            <p>선택된 권한이 없습니다.</p>
                                                        ) : (
                                                            manageAuths2.map((auth, idx) => (
                                                                <div key={idx} className="mb-2 mr-2 inline-flex items-center rounded-lg border border-gray-300 bg-gray-100 px-2 py-1 text-sm">
                                                                    {auth.authName}
                                                                    <button onClick={() => handleRemoveControl(auth.authId)} className="ml-2 text-red-500 hover:text-red-700">
                                                                        X
                                                                    </button>
                                                                </div>
                                                            ))
                                                        )}
                                                    </div>
                                                </div>
                                                <h5 className="text-md mb-5 font-semibold dark:text-white-light">권한 추가</h5>
                                                <div className="w-full mb-4">
                                                    <div className="flex">
                                                        <input
                                                            type="text"
                                                            className="form-input rounded-md"
                                                            placeholder="권한명 검색어 입력"
                                                            value={search}
                                                            onChange={(e) => setSearch(e.target.value)}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter') {
                                                                    setDetailPage(1);
                                                                    fetchAuths(1, searchtype, search);
                                                                }
                                                            }}
                                                        />

                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                            onClick={() => {
                                                                setDetailPage(1);
                                                                fetchAuths(1, searchtype, search);
                                                            }}
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                            </svg>
                                                            검색
                                                        </button>
                                                    </div>
                                                </div>
                                                
                                                <div className="datatables">
                                                    <DataTable<AuthInfo>
                                                        className="table-hover whitespace-nowrap"
                                                        withTableBorder={true}
                                                        withColumnBorders
                                                        striped
                                                        highlightOnHover
                                                        records={auths}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            { 
                                                                accessor: 'authName', 
                                                                title: '권한명', 
                                                                width: 100,
                                                                textAlign: 'center' 
                                                            },
                                                            { 
                                                                accessor: 'createdDate', 
                                                                title: '등록일', 
                                                                width: 75,
                                                                textAlign: 'center',
                                                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0] 
                                                            },
                                                            { 
                                                                accessor: 'updatedDate', 
                                                                title: '수정일', 
                                                                width: 75,
                                                                textAlign: 'center',
                                                                render: (row) => row.updatedDate?.split('T')[0].split(' ')[0] 
                                                            },
                                                            {
                                                                accessor: 'permissions',
                                                                textAlign: 'center',
                                                                title: '선택',
                                                                width: 50,
                                                                render: (record) => (
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={checkboxState[record.authId]?.checked || false} // 기존 관리된 체크 상태를 확인
                                                                        onChange={(e) => {
                                                                            const isChecked = e.target.checked;

                                                                            setCheckboxState((prev) => ({
                                                                                ...prev,
                                                                                [record.authId]: { checked: isChecked, name: record.authName },
                                                                            }));

                                                                            setCreateAuths((prev) => {
                                                                                if (isChecked) {
                                                                                    return [...prev, record.authId];
                                                                                } else {
                                                                                    return prev.filter((id) => id !== record.authId);
                                                                                }
                                                                            });

                                                                            // 체크가 해제된 항목을 삭제 권한에 추가
                                                                            if (!isChecked) {
                                                                                setDeleteAuths((prev) => [...prev, record.authId]);
                                                                            }
                                                                        }}
                                                                    />
                                                                ),
                                                            },
                                                        ]}
                                                        totalRecords={DetailTotalRecords}
                                                        recordsPerPage={pageSize}
                                                        page={DetailPage}
                                                        onPageChange={setDetailPage}
                                                        minHeight={250}
                                                        paginationWithEdges
                                                        paginationActiveBackgroundColor="blue"
                                                        getPaginationControlProps={(control) => ({
                                                            onClick: () => {
                                                                if (control === 'first') setDetailPage(1);
                                                                else if (control === 'last') setDetailPage(Math.ceil(DetailTotalRecords / pageSize));
                                                                else if (control === 'previous') setDetailPage(DetailPage - 1);
                                                                else if (control === 'next') setDetailPage(DetailPage + 1);
                                                            }
                                                        })}
                                                    />
                                                </div>
                                            </div>
                                            <div className='mt-4 flex items-center justify-center gap-2'>
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => handleEditPermission()}>
                                                    수정
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-dark gap-2"
                                                    onClick={() => {
                                                        setModal3(false);
                                                        handleBackToList();
                                                    }}
                                                >
                                                    목록
                                                </button>
                                            </div>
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

export default EmployeeAccessListTable;
