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
import { DataTable, DataTableColumn, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SearchFilter from '@/components/common/search/search-form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { TextFilter } from '@/components/common/search/text-filter';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton } from '@/components/common/button/form';
import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import DatePicker from '@/components/common/datepicker/date-picker';
import CheckModal from '@/components/common/modal/check-modal';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';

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

const cols = [
    { accessor: 'name', title: '이름' },
    { accessor: 'department', title: '부서' },
    { accessor: 'position', title: '직위' },
    { accessor: 'active_flag', title: '활성화 여부' },
];

const cols2 = [
    { accessor: 'name', title: '이름' },
    { accessor: 'department', title: '부서' },
    { accessor: 'position', title: '직위' },
];

const defaultFilters = {
    keyword: '',
    searchType: cols[0].accessor,
};

const defaultFilters2 = {
    keyword: '',
    searchType: cols[0].accessor,
};

// 고정 필터 추가
let fixedFilters = defaultFilters;
let fixedFilters2 = defaultFilters2;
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
    
    const [totalRecordsFlagN, setTotalRecordsFlagN] = useState(0);
    const [currentPageFlagN, setCurrentPageFlagN] = useState(1);
    
    const pageSize = 20; // Number of rows per page

    const [formData, setFormData] = useState<any>(defaultValue);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const [searchtype2, setSearchType2] = useState<any>(cols2[0].accessor);

    const [resetfilters, setResetfilters] = useState(false);
    const [resetfilters2, setResetfilters2] = useState(false);

    const [filters, setFilters] = useState(defaultFilters);
    const [filters2, setFilters2] = useState(defaultFilters2);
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

    const handleOpenListNone = async () => {

        setModal2(true);
        const requestData = {
            searchType: fixedFilters2.searchType,
            keyword: fixedFilters2.keyword,
            ttaStaffFlag: 'N',
        };

        try {
            const response = await postUserInfosAll(requestData);
            setUsersFlagN(response.content);
            setTotalRecordsFlagN(response.totalElements);
            setCurrentPageFlagN(1);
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
            searchType: filters.searchType,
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

    const handleSearch2 = () => {
        fixedFilters2 = {
            keyword: filters2.keyword,
            searchType: filters2.searchType,
        };

        setCurrentPageFlagN(1);
        handleOpenListNone();
    };

    const handleKeyPress2 = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch2();
        }
    };

    // 필터 초기화
    const resetFilters2 = () => {
        setFilters2(defaultFilters2);
        fixedFilters2 = defaultFilters2;
        setResetfilters2(true);
        setCurrentPageFlagN(1);
        fetchUserData(1, searchtype2, '');
    };

    const columns = [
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
    ] as DataTableColumn<UserInfo>[];

    const sub_columns = [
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
    ] as DataTableColumn<UserInfo>[];

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter
                    onSearch={handleSearch}
                    onReset={resetFilters}
                    initialFilters={defaultFilters}
                >
                    <SearchConditionFilter
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <RegisterButton onClick={() => handleOpenListNone()} />

                <DataTableWrapper
                    data={users}
                    columns={columns as any}
                    paginationBool={true}
                    totalRecords={totalRecords}
                    page={currentPage}
                    pageSize={pageSize}
                    onPageChange={setCurrentPage}
                />

                <div className="mb-4 flex items-center justify-end gap-2">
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
                                            <SearchFilter
                                                onSearch={handleSearch2}
                                                onReset={resetFilters2}
                                                initialFilters={defaultFilters2}
                                            >
                                                <SearchConditionFilter
                                                    searchType={filters2.searchType}
                                                    keyword={filters2.keyword}
                                                    options={cols2}
                                                    onSearchTypeChange={(value) => setFilters2({ ...filters2, searchType: value })}
                                                    onKeywordChange={(value) => setFilters2({ ...filters2, keyword: value })}
                                                    onKeyPress={handleKeyPress2}
                                                />
                                            </SearchFilter>
                                        
                                            <DataTableWrapper
                                                data={usersFlagN}
                                                columns={sub_columns}
                                                totalRecords={totalRecordsFlagN}
                                                page={currentPageFlagN}
                                                pageSize={pageSize}
                                                onPageChange={setCurrentPageFlagN}
                                            />

                                            <div className="my-4 flex items-center justify-center gap-2">
                                                <CreateFormButton
                                                    type="button"
                                                    onClick={() => handleUpdateUser_To_ttaStaffFlag_Y(selectedUsers)}
                                                />
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setModal2(false);
                                                        handleBackToList();
                                                    }}
                                                />
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>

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
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <DeleteFormButton
                                                    type="button"
                                                    onClick={handleDeleteUser}
                                                    text="삭제"
                                                />
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => setModalDel(false)}
                                                    text="취소"
                                                />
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
                                                <UpdateFormButton
                                                    type="button"
                                                    onClick={handleUpdateUser}
                                                />
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setModal3(false);
                                                        handleBackToList();
                                                        setFormData(defaultValue);
                                                    }}
                                                />
                                            </div>
                                        </div>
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

export default TTAStaffManagerListTable;
