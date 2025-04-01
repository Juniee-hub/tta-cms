'use client';
import { CreateFormButton, ListFormButton, SecondaryFormButton } from '@/components/common/button/form';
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
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import LoadingDialog from '@/components/common/form/Loading';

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
    const [isLoading, setIsLoading] = useState(false);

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

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchUserData(1);
    }, []);

    const handleOpenUserDetail = async (loginId: string | undefined) => {
        try {
            if (!loginId) return;
            const response = await postUserInfoDetail({ loginId });
            console.log(response);
            if (response) {
                setEditmode(true);
                setUserDetail(response);
            } else {
                toast({
                    title: 'None info user',
                });
            }
        } catch (error) {
            if ((userDetail?.loginId || userDetail?.username || userDetail?.company)){

                setUserDetail({
                    ...userDetail,
                    email: '없는 계정 정보입니다.',
                    industry: '없는 계정 정보입니다.',
                    bizCategory: '없는 계정 정보입니다.',
                    department: '없는 계정 정보입니다.',
                    position: '없는 계정 정보입니다.',
                    telephoneHead: '없는 계정 정보입니다.',
                    telephoneMid: '없는 계정 정보입니다.',
                    telephoneTail: ' 없는 계정 정보입니다.',
                });

            }
            console.log('Error fetching user detail:', error);
        }
    };

    const handleMaskUser = async (loginId: string) => {
        setEditmode(false);
        try {
            const response = await postMaskedUserInfo({ loginId });
            setUserDetail(response);
            setShowDetailTable(true);
        } catch (error) {
            console.log('Error masking user:', error);
        }
    };

    const handleOpenAuditLog = () => {
        setModal2(true);
        setFormData(defaultValue);
    };

    const handleRegisterAuditLog = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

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
        } catch (error) {
            console.log('Error registering audit log:', error);
        }

        handleCloseModal2();
        setIsLoading(false);
    };

    const handleClose = () => {
        setShowDetailTable(false);
        setTimeout(() => {
            setUserDetail(null);
            setEditmode(false);
        }, 200);
    };

    const handleCloseModal2 = () => {
        setModal2(false);
        setTimeout(() => {
            setFormData(defaultValue);
            reset(defaultValue);
        }, 200);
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
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.rowNum}
                </div>
            ),
        },
        {
            accessor: 'loginId',
            title: 'ID',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-keep">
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
                <div className="whitespace-pre-wrap break-keep">
                    <UnderlineButton onClick={() => handleMaskUser(record.loginId)} text={record.name} />
                </div>
            ),
        },
        {
            accessor: 'company',
            title: '소속',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.company}
                </div>
            ),
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfo) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.activeFlag}
                </div>
            ),
        },
        {
            accessor: 'createdDate',
            title: '포털 최초 접속일',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.createdDate?.split('T')[0].split(' ')[0]}
                </div>
            ),
        },
        {
            accessor: 'lastLoginDate',
            title: '포털 마지막 접속일',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.lastLoginDate?.split('T')[0].split(' ')[0]}
                </div>
            ),
        },
    ] as DataTableColumn<UserInfo>[];

    return (
        <div className="panel mt-0">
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
                        <div className="flex min-h-screen items-center justify-center md:px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={handleClose} />

                                    {/* Section 1 */}
                                    <div className="pt-4">
                                        <ModalTitle title="TTA 통합회원정보" />
                                        <div className="w-full overflow-x-auto">
                                            <table className="w-full table-fixed border">
                                                <colgroup>
                                                    <col style={{ width: 160, minWidth: 160 }} />
                                                    <col style={{ width: 160, minWidth: 160 }} />
                                                    <col style={{ width: 'auto', minWidth: 300 }} />
                                                </colgroup>
                                                <tbody>
                                                    <tr>
                                                        <th rowSpan={5} className="border-r bg-gray-100 px-4 text-center">
                                                            TTA 통합회원정보
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">회원ID</th>
                                                        <td>{userDetail?.loginId}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">성명</th>
                                                        <td>{userDetail?.username}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">이메일</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.email) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.email === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">{userDetail.email}</span>;
                                                                }
                                                                
                                                                return userDetail.email;
                                                            })()}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">업종</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.industry) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.industry === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">{userDetail.industry}</span>;
                                                                }
                                                                
                                                                return userDetail.industry;
                                                            })()}

                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">업무분야</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.bizCategory) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.bizCategory === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">{userDetail.bizCategory}</span>;
                                                                }
                                                                
                                                                return userDetail.bizCategory;
                                                            })()}
                                                        </td>
                                                    </tr>

                                                    <tr>
                                                        <th rowSpan={4} className="border-r bg-gray-100 px-4 text-center">
                                                            표준화 포탈
                                                            <br />회원정보
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">연락처</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.telephoneHead || !userDetail?.telephoneMid || !userDetail?.telephoneTail) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.telephoneHead === '없는 계정 정보입니다.' || userDetail.telephoneMid === '없는 계정 정보입니다.' || userDetail.telephoneTail === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">없는 계정 정보입니다.</span>;
                                                                }
                                                                
                                                                return `${userDetail?.telephoneHead} - ${userDetail?.telephoneMid} - ${userDetail?.telephoneTail}`;
                                                            })()}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">소속</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.company) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.company === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">없는 계정 정보입니다.</span>;
                                                                }
                                                                
                                                                return userDetail.company;
                                                            })()}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">부서</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.department) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.department === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">없는 계정 정보입니다.</span>;
                                                                }
                                                                
                                                                return userDetail.department;
                                                            })()}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">직위</th>
                                                        <td>
                                                            {(() => {
                                                                if (!userDetail?.position) {
                                                                    return <span className="text-red-500">마스킹 해제시 조회 가능</span>;
                                                                }
                                                                
                                                                if (userDetail.position === '없는 계정 정보입니다.') {
                                                                    return <span className="text-red-500">없는 계정 정보입니다.</span>;
                                                                }
                                                                
                                                                return userDetail.position;
                                                            })()}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            <ListFormButton type="button" onClick={handleClose} />
                                            <SecondaryFormButton type="button" onClick={handleOpenAuditLog} text="마스킹 해제" />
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
                        handleCloseModal2();
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-center justify-center md:px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[50rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={handleCloseModal2} />
                                    <form onSubmit={onSubmit}>
                                        <div className="pt-4">
                                            <ModalTitle title="개인정보 열람 사유 입력" />
                                            <form onSubmit={onSubmit}>
                                                <FormField.Select
                                                    label="열람목적"
                                                    name="type"
                                                    options={[{ label: '조회', value: '조회' }]}
                                                    value={formData.taskType}
                                                    onChange={(value) => {
                                                        const newValue = typeof value === 'object' && value !== null && 'target' in value ? 
                                                            value.target.value : value;
                                                        setFormData({ ...formData, taskType: newValue });
                                                        setValue('taskType', newValue);
                                                    }}
                                                    error={errors.taskType?.message}
                                                    required
                                                    // placeholder=""
                                                />
                                                <FormField.TextArea
                                                    label="열람사유"
                                                    id="purpose"
                                                    value={formData.purpose}
                                                    onChange={(e) => {
                                                        setFormData({ ...formData, purpose: e.target.value });
                                                        setValue('purpose', e.target.value);
                                                    }}
                                                    error={errors.purpose?.message}
                                                    required
                                                    maxLength={1300}
                                                />
                                            </form>
                                        </div>

                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            <ListFormButton type="button" onClick={handleCloseModal2} text="취소" />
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

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default MemberManagerListTable;
