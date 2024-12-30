'use client';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { AuthInfo, ManagerAuth, UserInfo, UserInfoDetail } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import Tippy from '@tippyjs/react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'tippy.js/dist/tippy.css';

const defaultAuthValue = {
    targetLoginId: 'testManager',
    authIds: [],
};

const TooltipContent = () => (
    <div className=" flex flex-col gap-1 bg-white p-2 text-sm text-black">
        <p>표준화위원회_표준화추진</p>
        <p>표준화위원회_IRP처리</p>
        <p>표준화위원회_위원회의</p>
        <p>표준화위원회_위원회/위원</p>
        <p>표준화위원회_위원승인</p>
        <p>표준화위원회_개인 이력 관리</p>
        <p>표준화위원회_리포트</p>
        <p>표준화위원회_표준화 과제</p>
        <p>표준화위원회_오픈소스 게시판</p>
        <p>표준화위원회_자료마당</p>

        <p className="mt-2 text-xs text-red-600">• 권한명 호버시 내부 권한 확인 가능</p>
        <p className="text-xs text-red-600">• 클릭시 해당권한 관리로 이동</p>
    </div>
);

const EmployeeAccessListTable = () => {
    const [recordsData, setRecordsData] = useState<UserInfo[]>();
    const [userDetail, setUserDetail] = useState<UserInfoDetail | null>(null);
    const [auths, setAuths] = useState<AuthInfo[]>([]);
    const [modal3, setModal3] = useState(false);
    const [checkboxState, setCheckboxState] = useState<{ [key: string]: boolean }>({});
    const [manageAuths, setManageAuths] = useState<ManagerAuth[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const { postUserInfos, postUserInfoDetail, postGetManagerAuths, postGetAuths, postDeleteManagerAuths, postCreateManagerAuths } = useApiPortals();

    const fetchUserData = async (page: number) => {
        const requestData = {
            searchType: 'name',
            keyword: '',
            ttaStaffFlag: 'Y',
        };

        const response = await postUserInfos(requestData, page - 1, pageSize); // Adjust API to be 0-indexed
        setRecordsData(response.content);
        setTotalRecords(response.totalElements);
    };

    const fetchAuths = async (page: number) => {
        try {
            const response = await postGetAuths(page - 1, pageSize);
            setAuths(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchUserData(currentPage);
        fetchAuths(currentPage);
    }, [currentPage]);

    const handleOpenDetail = async (loginId: string) => {
        setModal3(true);
        try {
            const response = await postUserInfoDetail({ loginId });
            setUserDetail(response);
        } catch (err) {
            console.error(err);
        }
        try {
            const response = await postGetManagerAuths({ targetLoginId: loginId });
            setManageAuths(response);
        } catch (err) {
            console.error(err);
        }
    };

    const { toast } = useToast();
    const [formData, setFormData] = useState(defaultAuthValue);

    const handleAddPermissions = async () => {
        try {
            if (!userDetail?.loginId) return;
            await postCreateManagerAuths({ targetLoginId: userDetail?.loginId, authIds: [1] });
            toast({
                title: 'Create Success',
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleRemovePermission = async () => {
        try {
            if (!userDetail?.loginId) return;
            await postDeleteManagerAuths({ targetLoginId: userDetail?.loginId, authIds: [1] });
            toast({
                title: 'Delete Success',
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="panel mt-6">
            <>
                <h5 className="mb-5 text-lg font-semibold dark:text-white-light">
                    직원 권한 관리 <span className="text-red-500">(TTA 직원 목록)</span>
                </h5>
                <div className="datatables">
                    <DataTable<UserInfo>
                        noRecordsText="No results match your search query"
                        highlightOnHover
                        className="table-hover whitespace-nowrap"
                        records={recordsData?.map((record, index) => ({ ...record, index: index + 1 })) || []}
                        columns={[
                            { accessor: 'index', title: '순번', textAlign: 'center' },
                            {
                                accessor: 'loginId',
                                title: 'ID',
                                textAlign: 'center',
                                render: (record: UserInfo) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => handleOpenDetail(record.loginId)} className="w-full text-left text-blue-500 underline">
                                            {record.loginId}
                                        </button>
                                    </div>
                                ),
                            },
                            { accessor: 'name', title: '이름', textAlign: 'center' },
                            { accessor: 'department', title: '소속', textAlign: 'center' },
                            {
                                accessor: 'position',
                                title: '부여된 권한명',
                                textAlign: 'center',
                                render: (record: UserInfo) => (
                                    <Tippy content={<TooltipContent />} placement="bottom" theme="custom-white">
                                        <div className="flex justify-center">
                                            <button className="w-full text-left">{record.position}</button>
                                        </div>
                                    </Tippy>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={currentPage}
                        onPageChange={setCurrentPage}
                        minHeight={200}
                        paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
                    />
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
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
                                                            {manageAuths.length === 0 && <p>선택된 권한이 없습니다.</p>}
                                                            {manageAuths.map((auth, idx) => (
                                                                <div key={idx} className="mb-2 mr-2 inline-flex items-center rounded-lg border border-gray-300 bg-gray-100 px-2 py-1 text-sm">
                                                                    {auth.authName}
                                                                    <button onClick={() => handleRemovePermission()} className="ml-2 text-red-500 hover:text-red-700">
                                                                        X
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <h5 className="text-md mb-5 font-semibold dark:text-white-light">권한 추가</h5>
                                                    <div className="w-full">
                                                        <div className="mb-8 flex">
                                                            <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" />

                                                            <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                                                검색
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="datatables">
                                                        <DataTable<AuthInfo>
                                                            noRecordsText="No results match your search query"
                                                            highlightOnHover
                                                            className="table-hover whitespace-nowrap"
                                                            records={auths}
                                                            columns={[
                                                                { accessor: 'authName', title: '권한 명', textAlign: 'center' },
                                                                { accessor: 'createdDate', title: '등록일', textAlign: 'center' },
                                                                { accessor: 'updatedDate', title: '수정일', textAlign: 'center' },
                                                                {
                                                                    accessor: 'permissions',
                                                                    textAlign: 'center',
                                                                    title: '선택',
                                                                    render: (record) => (
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={checkboxState[record.authId] || false}
                                                                            onChange={(e) => setCheckboxState((prev) => ({ ...prev, checked: e.target.checked }))}
                                                                        />
                                                                    ),
                                                                },
                                                            ]}
                                                            minHeight={200}
                                                        />
                                                        <div className="mt-4 flex justify-end">
                                                            <button className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600" onClick={handleAddPermissions}>
                                                                선택항목 추가
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className={`mt-4 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal3(false)}>
                                                        수정
                                                    </button>
                                                </div>
                                            </>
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

export default EmployeeAccessListTable;
