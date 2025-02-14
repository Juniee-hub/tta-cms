'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { MasterInfo, UserInfo } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const TopManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const { toast } = useToast();
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<MasterInfo[]>([]);
    const [users, setUsers] = useState<UserInfo[]>([]);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [errorModal, setErrorModal] = useState(false);
    const [totalUserRecords, setTotalUserRecords] = useState(0);
    const pageSizeUser = 20; // Number of rows per page
    const [loginId, setLoginId] = useState('');

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus<MasterInfo>>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [sortUserStatus, setSortUserStatus] = useState<DataTableSortStatus<UserInfo>>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const { postMasterInfos, postUserInfos, postChangeMaster } = useApiPortals();

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        // { accessor: 'turn', title: '순번' },
        { accessor: 'name', title: '이름' },
        { accessor: 'department', title: '부서' },
        { accessor: 'position', title: '직위' },
    ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const fetchMasterInfos = async () => {
        try {
            const res = await postMasterInfos();
            setRecordsData(res);
            setTotalRecords(res.length);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchUserData = async (page: number, searchType = searchtype, keyword = search) => {
        if (keyword === null) {
            setSearchType(null);
        }

        const requestData = {
            searchType: searchType,
            keyword: keyword,
            ttaStaffFlag: 'Y',
        };

        const response = await postUserInfos(requestData, page - 1, pageSizeUser); // Adjust API to be 0-indexed
        const sortedResponse = response.content.map((data, index) => ({
            ...data,
            order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
        }));

        setUsers(sortedResponse);
        setTotalUserRecords(response.totalElements);
    };

    const handleUpdateMaster = async () => {
        if (!AfterMaster) return;
        try {
            const requestData = {
                newMasterLoginId: loginId,
            };
            await postChangeMaster(requestData);
            setModal3(false);
            toast({ title: '최고관리자 변경이 완료되었습니다.' });
        } catch (error) {
            console.error(error);
        }
    };

    // 체크박스 클릭 이벤트
    const [selectedUsers, setSelectedUsers] = useState<{ loginId: string; department: string; position: string }[]>([]);
    const [BeforeMaster, BeforeMasterName] = useState<string>('');
    const [AfterMaster, AfterMasterName] = useState<string>('');
    const handleCheckboxChange = (user: UserInfo) => {
        setSelectedUsers((prevSelectedUsers) => {
            const isAlreadySelected = prevSelectedUsers.some((item) => item.loginId === user.loginId);

            if (isAlreadySelected) {
                // 선택된 항목이면 제거
                return prevSelectedUsers.filter((item) => item.loginId !== user.loginId);
            } else {
                // 선택되지 않은 항목이면 추가
                return [{ loginId: user.loginId, department: user.department, position: user.position }];
            }
        });

        if (selectedUsers.some((item) => item.loginId === user.loginId)) {
            // 선택 해제 시 AfterMasterName 초기화
            AfterMasterName('');
        } else {
            // 선택 시 AfterMasterName 설정
            AfterMasterName(user.name);
        }
    };

    useEffect(() => {
        fetchMasterInfos();
    }, []);

    // useEffect(() => {
    //     setPage(1);
    //     fetchUserData(1, searchtype, search);
    // }, [searchtype, search]);

    useEffect(() => {
        fetchUserData(page, searchtype, search);
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (modal2) {
            fetchUserData(page, searchtype, search); // 모달2가 열릴 때 데이터를 가져옴
        } else if (!modal2) {
            setSearch('');
            setSelectedUsers([]);
        }
    }, [modal2]); // 모달2 상태가 변경될 때 fetchUserData 호출

    return (
        <div className="panel mt-6">
            <div className="datatables">
                <DataTable<MasterInfo>
                    className="table-hover whitespace-nowrap"
                    records={recordsData.map((record, index) => ({ ...record, number: index + 1 }))}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'rowNum',
                            title: '순번',
                            width: 50,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'name',
                            title: '최고관리자',
                            width: 100,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'loginId',
                            title: '아이디',
                            width: 100,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'change',
                            title: '최고관리자 변경',
                            width: 100,
                            textAlign: 'center',
                            render: (record: MasterInfo) => (
                                <div className="flex justify-center">
                                    <button
                                        type="button"
                                        className="btn btn-success"
                                        onClick={() => {
                                            setModal2(true);
                                            setLoginId(record.loginId);
                                            BeforeMasterName(record.name);
                                        }}
                                    >
                                        변경
                                    </button>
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
                    minHeight={250}
                    withTableBorder={true}
                    paginationWithEdges
                    paginationActiveBackgroundColor="blue"
                    getPaginationControlProps={(control) => ({
                        onClick: () => {
                            if (control === 'first') setPage(1);
                            else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                            else if (control === 'previous') setPage(page - 1);
                            else if (control === 'next') setPage(page + 1);
                        }
                    })}
                />
            </div>
            <Transition appear show={modal2} as={Fragment}>
                <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <div className="flex items-center justify-center py-12 dark:bg-[#121c2c]">
                                        <h5 className="text-center text-lg font-bold">TTA 직원 검색 모달</h5>
                                    </div>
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
                                                                    fetchUserData(page, searchtype, search);
                                                                }
                                                            }}
                                                        />

                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                            onClick={() => {
                                                                setPage(1);
                                                                fetchUserData(page, searchtype, search);
                                                            }}
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                            </svg>
                                                            검색
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="datatables">
                                            <DataTable<UserInfo>
                                                className="table-hover whitespace-nowrap"
                                                records={users}
                                                noRecordsText="등록된 데이터가 없습니다."
                                                columns={[
                                                    {
                                                        accessor: 'checkbox',
                                                        title: '선택',
                                                        width: 75,
                                                        hidden: hideCols.includes('checkbox'),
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
                                                        width: 75,
                                                        hidden: hideCols.includes('rowNum'),
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'name',
                                                        title: '이름',
                                                        width: 100,
                                                        hidden: hideCols.includes('name'),
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'department',
                                                        title: '부서',
                                                        width: 100,
                                                        hidden: hideCols.includes('department'),
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'position',
                                                        title: '직위',
                                                        width: 100,
                                                        hidden: hideCols.includes('point'),
                                                        textAlign: 'center',
                                                    },
                                                ]}
                                                highlightOnHover
                                                sortStatus={sortUserStatus}
                                                onSortStatusChange={setSortUserStatus}
                                                minHeight={250}
                                                withTableBorder={true}
                                                totalRecords={totalUserRecords}
                                                recordsPerPage={pageSizeUser}
                                                page={page}
                                                onPageChange={setPage}
                                                paginationWithEdges
                                                paginationActiveBackgroundColor="blue"
                                                getPaginationControlProps={(control) => ({
                                                    onClick: () => {
                                                        if (control === 'first') setPage(1);
                                                        else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                                        else if (control === 'previous') setPage(page - 1);
                                                        else if (control === 'next') setPage(page + 1);
                                                    }
                                                })}
                                            />
                                        </div>
                                    </>
                                    <div className="my-4 flex items-center justify-center gap-2">
                                        <button
                                            type="button"
                                            className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                            onClick={() => {
                                                if (!AfterMaster) {
                                                    setErrorModal(true); // 에러 모달 열기
                                                    return;
                                                }
                                                setModal3(true);
                                                setModal2(false);
                                            }}
                                        >
                                            저장
                                        </button>
                                        <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal2(false)}>
                                            목록
                                        </button>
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
                        AfterMasterName('');
                        BeforeMasterName('');
                    }}
                >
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <div className="flex items-center justify-center py-12 dark:bg-[#121c2c]">
                                        <h5 className="text-center text-lg font-bold">최고관리자 변경확인</h5>
                                    </div>
                                    <>
                                        <div className="flex flex-col items-center text-center">
                                            <div>
                                                <img src="/assets/images/Vector.png" alt="Warning Icon" className="h-14 w-16" />
                                            </div>
                                            <div className="mt-4 border border-gray-400 px-40 py-8">
                                                {AfterMaster ? `최고 관리자를 "${BeforeMaster}"에서 "${AfterMaster}"로 변경하시겠습니까?` : '최고 관리자를 선택해주세요.'}
                                            </div>
                                        </div>
                                    </>
                                    <div className="my-8 flex items-center justify-center gap-2">
                                        <button type="button" className="btn btn-dark ltr:ml-3 rtl:mr-3" onClick={handleUpdateMaster} disabled={!AfterMaster}>
                                            예
                                        </button>
                                        <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                            아니오
                                        </button>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={errorModal} as={Fragment}>
                <Dialog as="div" open={errorModal} onClose={() => setErrorModal(false)} className="relative z-[1050]">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-black bg-opacity-25" />
                    </Transition.Child>

                    <div className="fixed inset-0 z-50 flex items-center justify-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-center align-middle shadow-xl transition-all">
                                <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                                    관리자 선택 필요
                                </Dialog.Title>
                                <div className="mt-4">
                                    <p className="text-sm text-gray-500">관리자를 선택해주세요.</p>
                                </div>
                                <div className="mt-6 flex justify-center">
                                    <button type="button" className="btn btn-primary" onClick={() => setErrorModal(false)}>
                                        확인
                                    </button>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default TopManagerListTable;
