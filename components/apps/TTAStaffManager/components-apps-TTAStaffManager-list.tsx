'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { UpdateUserInfoSchema } from '@/types/apps/TTAStaffManager/schema';
import { UserInfo } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { z } from 'zod';

const defaultValue = {
    targetLoginId: '',
    ttaStaffFlag: 'Y',
    name: '',
    department: '',
    position: '',
    company: '',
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
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);
    const [search] = useState('');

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

    const [searchtype2] = useState<any>(cols2[0].accessor);

    const [filters, setFilters] = useState(defaultFilters);
    const [filters2, setFilters2] = useState(defaultFilters2);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
                // console.log('error132: ', formattedErrors);
            }
            return false;
        }
    };

    const fetchUserData = async (page: number) => {
        setSelectedUsers([]); // 초기화
        if (search === null) {
            setSearchType(null);
        }

        const requestData = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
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
        try {
            await postUserDelete(requestData);
            toast({
                title: 'User deleted successfully',
            });
        } catch (error) {
            console.error('Error deleting user:', error);
        }
        setIsDeleteModalOpen(false);
        fetchUserData(currentPage);
    };

    useEffect(() => {
        fetchUserData(currentPage);
    }, [currentPage]);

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

    const openEditValidModal = () => {
        const isValid = validateForm(UpdateUserInfoSchema, formData);
        if (!isValid) return;

        setIsUpdateModalOpen(true);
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
        setIsUpdateModalOpen(false);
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

        if (currentPage === 1) {
            fetchUserData(1);
        } else {
            setCurrentPage(1);
        }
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
        setCurrentPage(1);
        fetchUserData(1);
    };

    const handleSearch2 = () => {
        fixedFilters2 = {
            keyword: filters2.keyword,
            searchType: filters2.searchType,
        };

        if (currentPageFlagN === 1) {
            handleOpenListNone();
        } else {
            setCurrentPageFlagN(1);
        }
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
        setCurrentPageFlagN(1);
        handleOpenListNone();
    };

    const columns = [
        {
            accessor: 'rowNum',
            title: '순번',
            width: 100,
            // hidden: hideCols.includes('number'),
            textAlign: 'center',
        },
        {
            accessor: 'loginId',
            title: 'ID',
            width: 150,
            // hidden: hideCols.includes('id'),
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '이름',
            width: 100,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="flex justify-center">
                    <UnderlineButton onClick={() => openUserDetail(record.loginId)} text={record.name} />
                </div>
            ),
        },
        {
            accessor: 'company',
            title: '소속',
            width: 200,
            // hidden: hideCols.includes('company'),
            textAlign: 'center',
        },
        {
            accessor: 'department',
            title: '부서',
            width: 150,
            // hidden: hideCols.includes('department'),
            textAlign: 'center',
        },
        {
            accessor: 'position',
            title: '직위',
            width: 150,
            // hidden: hideCols.includes('position'),
            textAlign: 'center',
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 100,
            // hidden: hideCols.includes('activationStatus'),
            textAlign: 'center',
        },
        {
            accessor: 'lastLoginDate',
            title: '포털 마지막 접속일',
            width: 200,
            // hidden: hideCols.includes('lastLoginDate'),
            textAlign: 'center',
            render: (row) => row.lastLoginDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'delete',
            title: '삭제',
            width: 150,
            // hidden: hideCols.includes('delete'),
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="flex justify-center">
                    <DeleteFormButton
                        onClick={() => {
                            setIsDeleteModalOpen(true);
                            setLoginId(record.loginId);
                        }}
                    />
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
                    <input type="checkbox" checked={selectedUsers.some((item) => item.loginId === record.loginId)} onChange={() => handleCheckboxChange(record)} />
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '순번',
            width: 100,
            // hidden: hideCols.includes('turn'),
            textAlign: 'center',
        },
        {
            accessor: 'loginId',
            title: 'ID',
            width: 150,
            // hidden: hideCols.includes('id'),
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '이름',
            width: 120,
            // hidden: hideCols.includes('name'),
            textAlign: 'center',
        },
        {
            accessor: 'department',
            title: '부서',
            width: 120,
            // hidden: hideCols.includes('department'),
            textAlign: 'center',
        },
        {
            accessor: 'position',
            title: '직위',
            width: 120,
            // hidden: hideCols.includes('point'),
            textAlign: 'center',
        },
    ] as DataTableColumn<UserInfo>[];

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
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

                <DataTableWrapper data={users} columns={columns as any} paginationBool={true} totalRecords={totalRecords} page={currentPage} pageSize={pageSize} onPageChange={setCurrentPage} />

                <div className="mb-4 flex items-center justify-end gap-2">
                    <Transition appear show={modal2} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal2}
                            onClose={() => {
                                setModal2(false);
                                setSelectedUsers([]);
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                            <div className="mb-6 flex items-center justify-center dark:bg-[#121c2c]">
                                                <h5 className="text-center text-lg font-bold">
                                                    TTA 직원 검색 모달 <br />
                                                    (통합홈페이지 계정 검색)
                                                </h5>
                                            </div>
                                            <SearchFilter onSearch={handleSearch2} onReset={resetFilters2} initialFilters={defaultFilters2}>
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
                                                <CreateFormButton type="button" onClick={() => handleUpdateUser_To_ttaStaffFlag_Y(selectedUsers)} />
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
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setModalDel(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="mb-6 text-heading-md font-bold">TTA 직원 삭제</div>
                                        <div className="">
                                            <p>{`해당 '${loginId}'의 아이디를 직원에서 삭제하시겠습니까?`}</p>
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <DeleteFormButton type="button" onClick={handleDeleteUser} text="삭제" />
                                                <ListFormButton type="button" onClick={() => setModalDel(false)} text="취소" />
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
                            setErrors({});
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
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
                                                        name="department"
                                                        defaultValue={formData.department}
                                                        className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, department: e.target.value }))}
                                                        onBlur={(e) => setFormData((prev) => ({ ...prev, department: e.target.value }))}
                                                    />
                                                    {errors && <ErrorMessage message={errors.department} />}
                                                </div>

                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">직위</div>
                                                <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                    <input
                                                        type="text"
                                                        name="position"
                                                        defaultValue={formData.position}
                                                        className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, position: e.target.value }))}
                                                        onBlur={(e) => setFormData((prev) => ({ ...prev, position: e.target.value }))}
                                                    />
                                                    {errors && <ErrorMessage message={errors.position} />}
                                                </div>
                                            </div>
                                            <div className="mt-4 flex justify-end gap-2">
                                                <UpdateFormButton type="button" onClick={openEditValidModal} />
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setModal3(false);
                                                        handleBackToList();
                                                        setFormData(defaultValue);
                                                        setErrors({});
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

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateUser} type="update" />

            {/* 삭제 확인 모달 */}
            <CheckModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteUser}
                type="delete"
                message={
                    <>
                        해당 <strong>{loginId}</strong>의 아이디를 직원에서 삭제하시겠습니까?
                    </>
                }
            />
        </div>
    );
};

export default TTAStaffManagerListTable;
