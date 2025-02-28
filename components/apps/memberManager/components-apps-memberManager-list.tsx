'use client';

import { CreateFormButton, ListFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { CreateUserInfoAuditLogSchema, CreateUserInfoAuditLogType } from '@/types/apps/memberManager/schema';
import { UserInfo, UserInfoDetail } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { UnderlineButton } from '@/components/common/datatable/button';
import { FormField } from '@/components/common/form/FormField';

const cols = [
    { accessor: 'name', title: '이름' },
    { accessor: 'login_id', title: 'ID' },
    { accessor: 'company', title: '소속' },
    { accessor: 'active_flag', title: '활성화 여부' },
];

const taskTypeList = [{ accessor: '조회', title: '조회' }];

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
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [modal2, setModal2] = useState(false);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [editmode, setEditmode] = useState(false);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const { toast } = useToast();
    const { postUserInfos, postUserInfoDetail, postMaskedUserInfo, postUserInfoAuditLog } = useApiPortals();
    const [users, setUsers] = useState<UserInfo[]>([]);
    const [userDetail, setUserDetail] = useState<UserInfoDetail | null>(null);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const [formData, setFormData] = useState(defaultValue);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateUserInfoAuditLogType>({
        resolver: zodResolver(CreateUserInfoAuditLogSchema),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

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
            if (response) {
                setEditmode(true);
                setUserDetail(response);
            } else {
                toast({
                    title: 'None info user',
                });
            }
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
            handleOpenUserDetail(userDetail?.loginId);
            toast({
                title: 'Audit log registered',
            });
            setModal2(false);
            setFormData(defaultValue);
            reset(defaultValue);
        } catch (error) {
            console.error('Error registering audit log:', error);
        }
        setIsCreateModalOpen(false);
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

        if (currentPage === 1) {
            fetchUserData(1);
        } else {
            setCurrentPage(1);
        }
    };

    const onSubmit = handleSubmit(async () => {
        setIsCreateModalOpen(true);
    });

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

    const columns = [
        {
            accessor: 'rowNum',
            title: '순번',
            width: 100,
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
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="flex justify-center">
                    <UnderlineButton onClick={() => handleMaskUser(record.loginId)} text={record.name} />
                </div>
            ),
        },
        {
            accessor: 'company',
            title: '소속',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '포털 최초 접속일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'lastLoginDate',
            title: '포털 마지막 접속일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.lastLoginDate?.split('T')[0].split(' ')[0],
        },
    ] as DataTableColumn<UserInfo>[];

    return (
        <div className="panel mt-6">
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

            <DataTableWrapper data={users} columns={columns as any} paginationBool={true} totalRecords={totalRecords} page={currentPage} pageSize={pageSize} onPageChange={setCurrentPage} />

            <Transition appear show={showDetailTable} as={Fragment}>
                <Dialog
                    as="div"
                    open={showDetailTable}
                    onClose={() => {
                        setShowDetailTable(false);
                        handleClose();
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
                                    {/* Section 1 */}
                                    <div className="mb-6 text-heading-md font-bold">
                                        <h2 className="mb-4 text-lg font-semibold">TTA 통합회원정보</h2>
                                        <div className="gap-4 rounded bg-[#dde7ee] p-6">
                                            <FormField.Input
                                                label="회원ID"
                                                value={userDetail?.loginId}
                                                count={false}
                                                readOnly
                                            />
                                            <FormField.Input
                                                label="성명"
                                                value={userDetail?.username}
                                                count={false}
                                                readOnly
                                            />
                                            <FormField.Input
                                                label="이메일"
                                                value={userDetail?.email}
                                                count={false}
                                                bgColor="bg-gray-300"
                                                readOnly
                                            />
                                            <FormField.Input
                                                label="업종"
                                                value={userDetail?.industry}
                                                count={false}
                                                bgColor="bg-gray-300"
                                                readOnly
                                            />
                                            <FormField.Input
                                                label="업무분야"
                                                value={userDetail?.bizCategory}
                                                count={false}
                                                bgColor="bg-gray-300"
                                                readOnly
                                            />
                                        </div>
                                    </div>

                                    {/* Section 2 */}
                                    <div className="mb-6 text-heading-md font-bold">
                                        <h2 className="mb-4 text-lg font-semibold">표준화 포탈 회원정보</h2>
                                        <div className="gap-4 rounded bg-[#dde7ee] p-6">
                                            <FormField.Input
                                                label="연락처"
                                                value={userDetail?.telephoneHead ? `${userDetail?.telephoneHead} - ${userDetail?.telephoneMid} - ${userDetail?.telephoneTail}` : ''}
                                                count={false}
                                                bgColor="bg-gray-300"
                                                readOnly
                                            />

                                            <FormField.Input
                                                label="소속"
                                                value={userDetail?.company}
                                                count={false}
                                                readOnly
                                            />

                                            <FormField.Input
                                                label="부서"
                                                value={userDetail?.department}
                                                count={false}
                                                bgColor="bg-gray-300"
                                                readOnly
                                            />

                                            <FormField.Input
                                                label="직위"
                                                value={userDetail?.position}
                                                count={false}
                                                bgColor="bg-gray-300"
                                                readOnly
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <div className="flex items-end justify-center gap-2">
                                            <CreateFormButton onClick={handleOpenAuditLog} text="마스킹 해제" />
                                            <ListFormButton type="button" onClick={handleClose} />
                                        </div>
                                    </div>

                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={modal2} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal2}
                    onClose={() => {
                        setModal2(false);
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[40rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <form onSubmit={onSubmit}>
                                        <div className="flex items-center justify-center py-6 dark:bg-[#121c2c]">
                                            <h5 className="text-center text-lg font-bold">개인정보 열람 사유 입력</h5>
                                        </div>
                                        <div className="">
                                            <div className="mb-4 flex flex-col items-start justify-between gap-2 md:flex-row md:gap-4">
                                                <div className="min-w-[6.25rem] shrink-0 font-bold md:pt-2">작업유형</div>
                                                <div className="w-full flex-1">
                                                    {/* <select
                                                        className={`w-full rounded border p-2 focus:outline-none ${errors.taskType?.message ? 'border-red-500' : ''}`}
                                                        value={formData.taskType}
                                                        {...register('taskType', { required: true })}
                                                        onChange={(e) => {
                                                            setFormData({ ...formData, taskType: e.target.value });
                                                            setValue('taskType', e.target.value);
                                                        }}
                                                    >
                                                        {taskTypeList.map((type) => (
                                                            <option key={type.accessor} value={type.accessor}>
                                                                {type.title}
                                                            </option>
                                                        ))}
                                                    </select> */}
                                                    <Select
                                                        className="tta-select"
                                                        classNamePrefix="react-select"
                                                        options={taskTypeList.map((option) => ({ label: option.title, value: option.accessor }))}
                                                        placeholder={''}
                                                        styles={selectStyles}
                                                        components={{ IndicatorSeparator: () => null }}
                                                        onChange={(selectedOption) => {
                                                            if (selectedOption) {
                                                                setFormData({ ...formData, taskType: selectedOption.value });
                                                                setValue('taskType', selectedOption.value);
                                                            }
                                                        }}
                                                        value={
                                                            taskTypeList.map((option) => ({ label: option.title, value: option.accessor })).find((option) => option.value === formData.taskType) || null
                                                        }
                                                        // isDisabled={true}
                                                    />
                                                    {errors && <span className="whitespace-nowrap text-sm text-red-500">{errors.taskType?.message}</span>}
                                                </div>
                                            </div>
                                            <div className="mb-4 flex flex-col items-start justify-between gap-2 md:flex-row md:gap-4">
                                                <div className="min-w-[6.25rem] shrink-0 font-bold md:pt-2">열람사유</div>
                                                <div className="w-full flex-1">
                                                    <textarea
                                                        {...register('purpose', { required: true })}
                                                        placeholder="텍스트 입력"
                                                        className="tta-textarea"
                                                        rows={4}
                                                        value={formData.purpose}
                                                        onChange={(e) => {
                                                            setFormData({ ...formData, purpose: e.target.value });
                                                            setValue('purpose', e.target.value);
                                                        }}
                                                    />
                                                    {errors && <span className="whitespace-nowrap text-sm text-red-500">{errors.purpose?.message}</span>}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-end">
                                            <CreateFormButton type="submit" text="저장" />
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* 저장 확인 모달 */}
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleRegisterAuditLog} type="save" />
        </div>
    );
};

export default MemberManagerListTable;
