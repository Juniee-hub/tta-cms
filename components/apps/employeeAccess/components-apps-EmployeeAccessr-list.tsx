'use client';
import { UnderlineButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useApiPortals } from '@/services/portals';
import { DetailEmployeeAccessSchema, DetailEmployeeAccessType } from '@/types/apps/employeeAccess/schema';
import { AuthInfo, ManagerAuth, ManagersAuth, UserInfoDetail } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import Tippy from '@tippyjs/react';
import { Fragment, useEffect, useState } from 'react';
import { DataTableColumn } from 'mantine-datatable';
import { useForm } from 'react-hook-form';
import 'tippy.js/dist/tippy.css';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { UpdateFormButton, ListFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';


const cols = [
    { accessor: 'name', title: '이름' },
    { accessor: 'loginId', title: 'ID' },
    { accessor: 'department', title: '소속' },
];

const cols2 = [{ accessor: 'auth_name', title: '권한명' }];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
};

const defaultFilters2 = {
    searchType: cols2[0].accessor,
    keyword: '',
};

const defaultData: UserInfoDetail = {
    loginId: '',
    username: '',
    email: '',
    industry: '',
    bizCategory: '',
    telephoneHead: '',
    telephoneMid: '',
    telephoneTail: '',
    company: '',
    department: '',
    position: '',
};

let fixedFilters = defaultFilters;
let fixedFilters2 = defaultFilters2;

const EmployeeAccessListTable = () => {
    const [recordsData, setRecordsData] = useState<ManagersAuth[]>([]);
    const [auths, setAuths] = useState<AuthInfo[]>([]);
    const [UserAuthDetailModal, setUserAuthDetailModal] = useState(false);
    const [checkboxState, setCheckboxState] = useState<{ [key: string]: { checked: boolean; name?: string } }>({});
    const [manageAuths, setManageAuths] = useState<ManagerAuth[]>([]);
    const [manageAuths2, setManageAuths2] = useState<ManagerAuth[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [page, setPage] = useState(1);
    const pageSize = 10; // Number of rows per page

    const [DetailPage, setDetailPage] = useState(1);
    const [DetailTotalRecords, setDetailTotalRecords] = useState(0);
    const [DeleteAuths, setDeleteAuths] = useState<number[]>([]);
    const [CreateAuths, setCreateAuths] = useState<number[]>([]);
    const { postUserInfoDetail, postGetManagerAuths, postGetManagersAuths, postGetAuths, postDeleteManagerAuths, postCreateManagerAuths } = useApiPortals();

    const [tooltipAuthNames, setTooltipAuthNames] = useState<{ [key: string]: ManagerAuth[] }>({});

    const [resetfilters, setResetfilters] = useState(false);
    const [resetfilters2, setResetfilters2] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [filters2, setFilters2] = useState(defaultFilters2);
    const [formData, setFormData] = useState<UserInfoDetail>(defaultData);

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

    const {} = useForm<DetailEmployeeAccessType>({
        resolver: zodResolver(DetailEmployeeAccessSchema),
        defaultValues: defaultData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const TooltipContent = ({ managerAuths }: { managerAuths: ManagerAuth[] }) => (
        <div className="flex flex-col gap-1 bg-white p-2 text-sm text-black">
            {managerAuths.length > 0 ? managerAuths.map((auth, index) => <p key={index}>{auth.authName}</p>) : <p className="text-gray-500">권한이 없습니다.</p>}
            {/* <p className="mt-2 text-xs text-red-600">• 권한명 호버시 내부 권한 확인 가능</p>
            <p className="text-xs text-red-600">• 클릭시 해당권한 관리로 이동</p> */}
        </div>
    );

    const FetchTooltipContent = async (record: ManagersAuth) => {
        try {
            setTooltipAuthNames((prev) => ({ ...prev, [record.loginId]: record.auths }));
        } catch (err) {
            console.error(err);
        }
    };

    const fetchUserData = async (page: number) => {
        const requestData = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postGetManagersAuths(requestData, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    };

    const fetchAuths = async (page: number = DetailPage) => {
        const requestData = {
            searchType: fixedFilters2.searchType,
            keyword: fixedFilters2.keyword,
        };

        try {
            const response = await postGetAuths(requestData, page - 1, pageSize);
            setAuths(response.content);
            setDetailTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchDetail = async (loginId: string) => {
        try {
            const response = await postUserInfoDetail({ loginId });
            setFormData(response);
        } catch (err) {
            setFormData({
                loginId: '없는 계정 정보입니다.',
                username: '없는 계정 정보입니다.',
                department: '없는 계정 정보입니다.',
                position: '없는 계정 정보입니다.',
                company: '없는 계정 정보입니다.',
            });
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

    const handleCloseAuthDetailModal = () => {
        setUserAuthDetailModal(false);
        
        setTimeout(() => {
            handleBackToList();
        }, 200);
    };

    useEffect(() => {
        fetchAuths(DetailPage);
    }, [DetailPage]);

    useEffect(() => {
        fetchUserData(page);
    }, [page]);

    const handleOpenDetail = async (loginId: string) => {
        setDetailPage(1);

        await fetchDetail(loginId);
        await fetchAuths(1);
        setUserAuthDetailModal(true);
    };

    const handleCheckboxChange = (authId: number, authName: string, checked: boolean) => {
        setCheckboxState((prev) => ({
            ...prev,
            [authId]: { checked, name: authName },
        }));

        if (checked) {
            setCreateAuths((prev) => [...prev, authId]);
            setManageAuths2((prev) => [...prev, { authId, authName }]);
        } else {
            setCreateAuths((prev) => prev.filter((id) => id !== authId));
            setManageAuths2((prev) => prev.filter((auth) => auth.authId !== authId));
            setDeleteAuths((prev) => [...prev, authId]);
        }
    };

    const handleRemoveControl = (authId: number) => {
        setManageAuths2((prev) => prev.filter((auth) => auth.authId !== authId));
        setDeleteAuths((prev) => [...prev, authId]);
        setCreateAuths((prev) => prev.filter((id) => id !== authId));

        setCheckboxState((prev) => ({
            ...prev,
            [authId]: { checked: false, name: prev[authId]?.name },
        }));
    };

    const handleEditPermission = async () => {
        // Exclude items from CreateAuths in DeleteAuths
        const filteredDeleteAuths = DeleteAuths.filter((authId) => !CreateAuths.includes(authId));

        if (filteredDeleteAuths.length > 0 && formData?.loginId) {
            await postDeleteManagerAuths({ targetLoginId: formData.loginId, authIds: filteredDeleteAuths });
        }

        if (CreateAuths.length > 0 && formData?.loginId) {
            await postCreateManagerAuths({ targetLoginId: formData.loginId, authIds: CreateAuths });
        }

        setIsUpdateModalOpen(false);
        setUserAuthDetailModal(false);
        handleBackToList();
        fetchUserData(page);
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
                    checked: true,
                }));
            setManageAuths2(updatedManageAuths2);
        }
    }, [checkboxState]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchUserData(page);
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
        setResetfilters(true);
        fetchUserData(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchUserData(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    const handleSearch2 = () => {
        fixedFilters2 = {
            searchType: filters2.searchType,
            keyword: filters2.keyword,
        };

        if (DetailPage === 1) {
            fetchAuths(DetailPage);
        } else {
            setDetailPage(1);
        }
    };

    const handleKeyPress2 = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch2();
        }
    };

    const resetFilters2 = () => {
        setFilters2(defaultFilters2);
        fixedFilters2 = defaultFilters2;
        setDetailPage(1);
        setResetfilters2(true);
    };

    useEffect(() => {
        if (resetfilters2) {
            fetchAuths(DetailPage);
            setResetfilters2(false);
        }
    }, [resetfilters2]);

    const main_columns = [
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
        },
        {
            accessor: 'name',
            title: '이름',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'department',
            title: '소속',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'position',
            title: '부여된 권한명',
            // width: 150,
            textAlign: 'center',
            render: (record: ManagersAuth) => (
                <Tippy
                    content={<TooltipContent managerAuths={tooltipAuthNames[record.loginId] || []} />}
                    placement="bottom"
                    theme="custom-white"
                    interactive
                    onShow={() => {
                        FetchTooltipContent(record);
                    }}
                >
                    <span>
                        {record.auths?.length > 0 ? (
                            record.auths?.map((auth) => auth.authName).join(', ')
                            // <UnderlineButton
                            //     onClick={() => handleOpenDetail(record.loginId)}
                            //     text={record.auths?.map((auth) => auth.authName).join(', ')}
                            //     span_className="underline cursor-pointer text-blue-500 hover:text-blue-700 block truncate"
                            // />
                        ) : (
                            "부여된 권한이 없습니다"
                            // <UnderlineButton
                            //     onClick={() => handleOpenDetail(record.loginId)}
                            //     text="부여된 권한이 없습니다"
                            //     span_className="underline cursor-pointer text-black hover:text-black/50 block truncate"
                            // />
                        )}
                    </span>
                </Tippy>
            ),
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (record: ManagersAuth) => (
                <EditButton text="수정" onClick={() => handleOpenDetail(record.loginId)} />
            ),
        },
    ] as DataTableColumn<ManagersAuth>[];

    const sub_columns = [
        {
            accessor: 'permissions',
            textAlign: 'center',
            title: '선택',
            width: 75,
            render: (record) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
                        <input type="checkbox" checked={checkboxState[record.authId]?.checked || false} onChange={(e) => handleCheckboxChange(record.authId, record.authName, e.target.checked)} />
                        <span className="tta-checkbox--checkmark"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'authName',
            title: '권한명',
            // width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 200,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'updatedDate',
            title: '수정일',
            width: 200,
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
        },
    ] as DataTableColumn<AuthInfo>[];

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <SearchConditionFilter
                        label="검색 조건"
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper data={recordsData} columns={main_columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <Transition appear show={UserAuthDetailModal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={UserAuthDetailModal}
                        onClose={handleCloseAuthDetailModal}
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
                                        <>
                                            <div>
                                                <ModalCloseButton handleCloseModal={handleCloseAuthDetailModal} />
                                                
                                                <ModalTitle title="직원 권한 관리" />
                                                
                                                <FormField.Input
                                                    label="회원 ID"
                                                    id="title"
                                                    value={formData.loginId}
                                                    className="pointer-events-none"
                                                    required
                                                    maxLength={100}
                                                />
                                                <FormField.Input
                                                    label="성명"
                                                    id="username"
                                                    value={formData.username}
                                                    className="pointer-events-none"
                                                    required
                                                    maxLength={100}
                                                />
                                                <FormField.Input
                                                    label="부서"
                                                    id="department"
                                                    value={formData.department}
                                                    className="pointer-events-none"
                                                    required
                                                    maxLength={100}
                                                />

                                                <div className="mb-4 flex flex-col items-start justify-between gap-2 md:flex-row md:gap-4">
                                                    <label className="min-w-[6.25rem] shrink-0 font-bold md:pt-2">선택된 권한</label>
                                                    <div className="mb-8 min-h-[5rem] w-full rounded-md border border-tta-color/border-input-fill p-2 md:flex-1">
                                                        {(() => {
                                                            // 계정 정보가 없는 경우
                                                            if (formData.loginId === '없는 계정 정보입니다.') {
                                                                return <p className="text-red-500">없는 계정 정보입니다.</p>;
                                                            }
                                                            
                                                            // 권한 목록이 비어있는 경우
                                                            if (manageAuths2.length === 0) {
                                                                return <p>선택된 권한이 없습니다.</p>;
                                                            }
                                                            
                                                            // 권한 목록이 있는 경우
                                                            return (
                                                                <div className="flex flex-wrap gap-2">
                                                                    {manageAuths2.map((auth, idx) => (
                                                                        <div key={idx} className="inline-flex items-center rounded-lg border border-gray-300 bg-gray-100 px-2 py-1 text-sm">
                                                                            {auth.authName}
                                                                            < button onClick={() => handleRemoveControl(auth.authId)} className="ml-2 text-red-500 hover:text-red-700">
                                                                                X
                                                                            </button>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            );
                                                        })()}
                                                    </div>
                                                </div>
                                                
                                                <hr className="my-4 border-t border-gray-300" />

                                                {formData.loginId !== '없는 계정 정보입니다.' && (
                                                    <>
                                                        <ModalTitle title="권한 추가" />

                                                        <div className="mb-4 w-full">
                                                            <SearchFilter onSearch={handleSearch2} onReset={resetFilters2} initialFilters={defaultFilters2}>
                                                                <TextFilter
                                                                    label="권한명"
                                                                    value={filters2.keyword}
                                                                    onChange={(value) => setFilters2({ ...filters2, keyword: value })}
                                                                    placeholder="권한명 검색어 입력"
                                                                    onKeyPress={handleKeyPress2}
                                                                />
                                                            </SearchFilter>
                                                        </div>

                                                        <DataTableWrapper
                                                            data={auths}
                                                            columns={sub_columns}
                                                            totalRecords={DetailTotalRecords}
                                                            page={DetailPage}
                                                            pageSize={pageSize}
                                                            onPageChange={setDetailPage}
                                                        />
                                                        <div className="mt-4 flex items-center justify-end gap-2">
                                                            <ListFormButton text="목록" onClick={handleCloseAuthDetailModal} />
                                                            <UpdateFormButton text="수정" onClick={() => setIsUpdateModalOpen(true)} />
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditPermission} type="update" />

            </>
        </div>
    );
};

export default EmployeeAccessListTable;
