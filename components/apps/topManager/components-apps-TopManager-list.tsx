'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { MasterInfo, StaffInfo } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import LoadingDialog from '@/components/common/form/Loading';
import { ButtonFilter } from '@/components/common/search/button-filter';

const cols = [
    { accessor: 'name', title: '이름' },
    { accessor: 'department', title: '부서' },
    { accessor: 'position', title: '직위' },
];

const buttonOptions = [
    { accessor: 'Y', title: '최고관리자 제외' },
    { accessor: 'N', title: '최고관리자 포함' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    excludeMaster: 'Y',
};

let fixedFilters = defaultFilters;

const TopManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const { toast } = useToast();
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<MasterInfo[]>([]);
    const [users, setUsers] = useState<StaffInfo[]>([]);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [errorModal, setErrorModal] = useState(false);
    const [totalUserRecords, setTotalUserRecords] = useState(0);
    const pageSizeUser = 10;
    const [previousAdminId, setPreviousAdminId] = useState('');
    const [newAdminId, setNewAdminId] = useState('');

    const [filters, setFilters] = useState(defaultFilters);

    const [isLoading, setIsLoading] = useState(false);

    const { postMasterInfos, postChangeMaster, postGetStaffInfos } = useApiPortals();

    const fetchMasterInfos = async () => {
        try {
            const res = await postMasterInfos();
            setRecordsData(res);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchUserData = async (page: number) => {
        const requestData = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            excludeMaster: fixedFilters.excludeMaster,
        };

        const response = await postGetStaffInfos(requestData, page - 1, pageSizeUser);

        setUsers(response.content);
        setTotalUserRecords(response.totalElements);
    };

    const handleUpdateMaster = async () => {
        setModal3(false);
        if (!AfterMaster) return;
        setIsLoading(true);

        try {
            const requestData = {
                oldMasterLoginId: previousAdminId,
                newMasterLoginId: newAdminId,
            };
            await postChangeMaster(requestData);
            toast({ title: '최고관리자 변경이 완료되었습니다.' });
        } catch (error) {
            console.log(error);
        }

        setModal2(false);
        setIsLoading(false);
        setPreviousAdminId('');
        setNewAdminId('');
    };

    const handleCloseModal2 = () => {
        setModal2(false);
        fixedFilters = defaultFilters;
        fixedFilters.excludeMaster = 'Y';

        setTimeout(() => {
            setFilters(defaultFilters);
            setSelectedUsers([]);
            setPreviousAdminId('');
            setNewAdminId('');
        }, 200);
    };

    // 체크박스 클릭 이벤트
    const [selectedUsers, setSelectedUsers] = useState<{ loginId: string; department: string; position: string }[]>([]);
    const [BeforeMaster, BeforeMasterName] = useState<string>('');
    const [AfterMaster, AfterMasterName] = useState<string>('');

    const handleCheckboxChange = (user: StaffInfo) => {
        setNewAdminId(user.loginId);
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

    useEffect(() => {
        fetchUserData(page);
    }, [page, fixedFilters.excludeMaster]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (modal2) {
            fetchUserData(page); // 모달2가 열릴 때 데이터를 가져옴
        } else if (!modal2) {
            setSelectedUsers([]);
        }
    }, [modal2]); // 모달2 상태가 변경될 때 fetchUserData 호출

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
            searchType: filters.searchType,
            excludeMaster: filters.excludeMaster,
        };

        if (page === 1) {
            fetchUserData(1);
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        fixedFilters.excludeMaster = 'Y';
        setPage(1);
        fetchUserData(1);
    };

    const Master_columns = [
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
                    <EditButton
                        text="변경"
                        onClick={() => {
                            setPreviousAdminId(record.loginId);
                            BeforeMasterName(record.name);
                            filters.excludeMaster = 'Y';
                            fixedFilters.excludeMaster = 'Y';
                            setModal2(true);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<MasterInfo>[];

    const TTAstaff_COLUMNS = [
        {
            accessor: 'checkbox',
            title: '선택',
            width: 75,
            textAlign: 'center',
            render: (record: StaffInfo) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
                        <input
                            type="checkbox"
                            checked={selectedUsers.some((item) => item.loginId === record.loginId)}
                            onChange={() => handleCheckboxChange(record)}
                            disabled={previousAdminId === record.loginId}
                            className="form-checkbox"
                        />
                        <span className="tta-checkbox--checkmark"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '이름',
            width: 150,
            textAlign: 'center',
            render: (record: StaffInfo) => {
                return (
                    <div className="whitespace-nowrap break-keep">
                        <span>{record.name}</span>
                    </div>
                );
            },
        },
        {
            accessor: 'loginId',
            title: 'ID',
            width: 150,
            textAlign: 'center',
            render: (record: StaffInfo) => {
                return (
                    <div className="whitespace-nowrap break-keep">
                        <span>{record.loginId}</span>
                    </div>
                );
            },
        },
        {
            accessor: 'department',
            title: '부서',
            width: 150,
            textAlign: 'center',
            render: (record: StaffInfo) => {
                return (
                    <div className="whitespace-nowrap break-keep">
                        <span>{record.department}</span>
                    </div>
                );
            },
        },
        {
            accessor: 'position',
            title: '직위',
            width: 150,
            textAlign: 'center',
            render: (record: StaffInfo) => {
                return (
                    <div className="whitespace-nowrap break-keep">
                        <span>{record.position}</span>
                    </div>
                );
            },
        },
    ] as DataTableColumn<StaffInfo>[];

    return (
        <>
            <div className="panel mt-0">
                <DataTableWrapper data={recordsData} columns={Master_columns} paginationBool={false} />
            </div>

            <Transition appear show={modal2} as={Fragment}>
                <Dialog as="div" open={modal2} onClose={handleCloseModal2}>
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
                                    <ModalCloseButton handleCloseModal={handleCloseModal2} />

                                    <ModalTitle title="TTA 직원 검색" />

                                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>

                                        <ButtonFilter
                                            label="명단 포함 여부"
                                            value={filters.excludeMaster}
                                            options={buttonOptions.map((option) => ({ label: option.title, value: option.accessor }))}
                                            onChange={(value) => {
                                                setPage(1);
                                                setFilters({ ...filters, excludeMaster: value });
                                                fixedFilters.excludeMaster = value;
                                            }}
                                            // onChangeComplete={handleSearch}
                                        />

                                        <SearchConditionFilter
                                            searchType={filters.searchType}
                                            keyword={filters.keyword}
                                            options={cols}
                                            onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                                            onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                                            onKeyPress={handleKeyPress}
                                        />
                                    </SearchFilter>
                                    <DataTableWrapper
                                        data={users}
                                        columns={TTAstaff_COLUMNS}
                                        paginationBool={true}
                                        totalRecords={totalUserRecords}
                                        page={page}
                                        pageSize={pageSizeUser}
                                        onPageChange={setPage}
                                    />
                                    <div className="mt-4 flex items-center justify-end gap-2">
                                        <ListFormButton type="button" onClick={handleCloseModal2} text="목록" />
                                        <UpdateFormButton
                                            type="button"
                                            text="변경"
                                            disabled={!AfterMaster}
                                            onClick={() => {
                                                if (!AfterMaster) {
                                                    setErrorModal(true);
                                                    return;
                                                }
                                                setModal3(true);
                                                // setModal2(false);
                                            }}
                                        />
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <div className="mb-6 flex items-center justify-center dark:bg-[#121c2c]">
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
                                        <ListFormButton type="button" text="아니오" onClick={() => setModal3(false)} />
                                        <UpdateFormButton type="button" text="예" onClick={handleUpdateMaster} disabled={!AfterMaster} />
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
                                    <CreateFormButton type="button" text="확인" onClick={() => setErrorModal(false)} />
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </Dialog>
            </Transition>

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default TopManagerListTable;
