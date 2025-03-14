'use client';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton, DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { UpdateUserInfoSchema, UpdateUserInfoType } from '@/types/apps/TTAStaffManager/schema';
import { UserInfo } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { z } from 'zod';
import { FormField } from '@/components/common/form/FormField';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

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

    const [RegisterModal, setRegisterModal] = useState(false);
    const [UserDetailModal, setUserDetailModal] = useState(false);
    const [search] = useState('');

    const { toast } = useToast();
    const { postUserInfos, postUserInfosAll, postUserInfoDetail, postUserDelete, postUpdateUserInfo } = useApiPortals();
    const [users, setUsers] = useState<UserInfo[]>([]);
    const [usersFlagN, setUsersFlagN] = useState<UserInfo[]>([]);

    const [loginId, setLoginId] = useState('');

    const [totalRecords, setTotalRecords] = useState(0);
    const [page, setPage] = useState(1);

    const [totalRecordsFlagN, setTotalRecordsFlagN] = useState(0);
    const [currentPageFlagN, setCurrentPageFlagN] = useState(1);

    const pageSize = 10; // Number of rows per page

    const [formData, setFormData] = useState<any>(defaultValue);

    const [filters, setFilters] = useState(defaultFilters);
    const [filters2, setFilters2] = useState(defaultFilters2);

    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateUserInfoType>({
        resolver: zodResolver(UpdateUserInfoSchema),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        setIsUpdateModalOpen(true);
    });

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const fetchUserData = async (page: number) => {
        setSelectedUsers([]); // 초기화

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
        fetchUserData(page);
    };

    useEffect(() => {
        fetchUserData(page);
    }, [page]);

    useEffect(() => {
        fetchUserData(currentPageFlagN);
    }, [currentPageFlagN]);

    const handleOpenListNone = async () => {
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
            setRegisterModal(true);
        } catch (error) {
            console.error(error);
        }
    };

    const openEditValidModal = () => {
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
        setUserDetailModal(false);
        fetchUserData(page);
        setFormData(defaultValue);
        setIsUpdateModalOpen(false);
    };

    const handleUpdateUser_To_ttaStaffFlag_Y = async () => {
        setIsRegisterModalOpen(false);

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
            setRegisterModal(false);
            setPage(1);
            setSelectedUsers([]); // 초기화
            setFormData(defaultValue);
        } catch (error) {
            console.error('Error updating users:', error);
            handleBackToList();
        }

        fetchUserData(page);
    };

    const handleCloseRegisterModal = () => {
        setRegisterModal(false);
        setTimeout(() => {
            setSelectedUsers([]);
        }, 200);
    };

    const handleCloseUserDetailModal = () => {
        setUserDetailModal(false);
        setTimeout(() => {
            setFormData(defaultValue);
        }, 200);
    };

    const openUserDetail = async (loginId: string) => {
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
            setFormData({
                targetLoginId: '없는 계정 정보입니다.',
                ttaStaffFlag: 'Y',
                name: '없는 계정 정보입니다.',
                department: '없는 계정 정보입니다.',
                position: '없는 계정 정보입니다.',
                company: '없는 계정 정보입니다.',
            });


            console.error('Error fetching user detail:', error);
        }
        setUserDetailModal(true);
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
        setRegisterModal(false); // 모달 닫기
    };

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
            searchType: filters.searchType,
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

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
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
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'loginId',
            title: 'ID',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.loginId}
                </div>
            ),
        },
        {
            accessor: 'name',
            title: '이름',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.name}
                </div>
            ),
        },
        {
            accessor: 'company',
            title: '소속',
            width: 200,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.company}
                </div>
            ),
        },
        {
            accessor: 'department',
            title: '부서',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.department}
                </div>
            ),
        },
        {
            accessor: 'position',
            title: '직위',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.position}
                </div>
            ),
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.activeFlag}
                </div>
            ),
        },
        {
            accessor: 'lastLoginDate',
            title: '마지막 접속일',
            width: 200,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.lastLoginDate?.split('T')[0].split(' ')[0]}
                </div>
            ),
        },
        {
            accessor: 'delete',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="flex items-center justify-center gap-2">
                    <DeleteButton
                        onClick={() => {
                            setIsDeleteModalOpen(true);
                            setLoginId(record.loginId);
                        }}
                    />
                    <EditButton text="수정" onClick={() => openUserDetail(record.loginId)} />
                </div>
            ),
        },
    ] as DataTableColumn<UserInfo>[];

    const sub_columns = [
        {
            accessor: 'checkbox',
            title: '선택',
            width: 75,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
                        <input type="checkbox" checked={selectedUsers.some((item) => item.loginId === record.loginId)} onChange={() => handleCheckboxChange(record)} />
                        <span className="tta-checkbox--checkmark"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            // hidden: hideCols.includes('turn'),
            textAlign: 'center',
        },
        {
            accessor: 'loginId',
            title: 'ID',
            // width: 150,
            // hidden: hideCols.includes('id'),
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '이름',
            // width: 150,
            // hidden: hideCols.includes('name'),
            textAlign: 'center',
        },
        {
            accessor: 'department',
            title: '부서',
            // width: 150,
            // hidden: hideCols.includes('department'),
            textAlign: 'center',
        },
        {
            accessor: 'position',
            title: '직위',
            // width: 150,
            // hidden: hideCols.includes('point'),
            textAlign: 'center',
        },
    ] as DataTableColumn<UserInfo>[];
    useEffect(() => {
        console.log('Validation Errors:', errors);
    }, [errors]);

    useEffect(() => {
        reset(formData);
    }, [formData, reset]);

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={() => handleOpenListNone()} />}>
                    <SearchConditionFilter
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper data={users} columns={columns as any} paginationBool={true} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <div className="mb-4 flex items-center justify-end gap-2">
                    <Transition appear show={RegisterModal} as={Fragment}>
                        <Dialog as="div" open={RegisterModal} onClose={handleCloseRegisterModal}>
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
                                            <ModalCloseButton handleCloseModal={handleCloseRegisterModal} />
                                            <ModalTitle title="TTA 직원 검색 모달 (통합홈페이지 계정 검색)" />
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

                                            <div className="my-4 flex items-center justify-end gap-2">
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setRegisterModal(false);
                                                        handleBackToList();
                                                    }}
                                                />
                                                <CreateFormButton type="button" onClick={() => setIsRegisterModalOpen(true)} disabled={selectedUsers.length === 0} />
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>

                <Transition appear show={UserDetailModal} as={Fragment}>
                    <Dialog as="div" open={UserDetailModal} onClose={handleCloseUserDetailModal}>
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
                                            <ModalCloseButton handleCloseModal={handleCloseUserDetailModal} />
                                            <ModalTitle title="TTA 직원 상세 정보" />
                                            {/* <div className="grid grid-cols-5 gap-px bg-gray-200"> */}
                                            <form onSubmit={onSubmit}>
                                                <div>
                                                    <FormField.Input 
                                                        label="회원 ID"
                                                        name="targetLoginId"
                                                        value={formData.targetLoginId || 'null'}
                                                        count={false} 
                                                        readOnly 
                                                        required
                                                    />

                                                    <FormField.Input 
                                                        label="성명"
                                                        name="name"
                                                        value={formData.name || 'null'}
                                                        count={false} 
                                                        readOnly
                                                    />

                                                    <FormField.Input 
                                                        label="소속"
                                                        name="company"
                                                        value={formData.company || 'null'}
                                                        count={false} 
                                                        readOnly
                                                    />

                                                    <FormField.Input
                                                        label="부서"
                                                        id="department"
                                                        value={formData.department}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('department', e.target.value);
                                                        }}
                                                        maxLength={100}
                                                        error={errors.department?.message}
                                                        required
                                                    />

                                                    <FormField.Input
                                                        label="직위"
                                                        id="position"
                                                        value={formData.position}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('position', e.target.value);
                                                        }}
                                                        maxLength={100}
                                                        error={errors.position?.message}
                                                        required
                                                    />
                                                </div>
                                                <div className="mt-4 flex justify-end gap-2">
                                                    <ListFormButton
                                                        type="button"
                                                        onClick={() => {
                                                            handleCloseUserDetailModal();
                                                            handleBackToList();
                                                        }}
                                                    />
                                                    {formData.targetLoginId !== '없는 계정 정보입니다.' &&  (
                                                        <UpdateFormButton type="submit" />
                                                    )}
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>

            {/* 등록 확인 모달 */}
            <CheckModal isOpen={isRegisterModalOpen} onClose={() => setIsRegisterModalOpen(false)} onConfirm={handleUpdateUser_To_ttaStaffFlag_Y} type="create" />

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
