'use client';
import Tippy from '@tippyjs/react';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import 'tippy.js/dist/tippy.css';
import { Dialog, Transition } from '@headlessui/react';

const rowData = [
    {
        index: 1,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '표준화 전략 최고 관리자, 표준화위원회 콘텐츠 관리자, ICT 자문 관리자',
    },
    {
        index: 2,
        id_employee: 'dndnjsrla3341',
        name: '김회원',
        department: '표준화위원회',
        permissions: '표준화위원회 전력관리자',
    },
    {
        index: 3,
        id_employee: 'rlawjqdh55',
        name: '김정보',
        department: '정보화팀',
        permissions: '권한없음',
    },
    {
        index: 4,
        id_employee: 'vywnsral1234',
        name: '나길동',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 5,
        id_employee: 'vywnsral1234',
        name: '노현수',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 6,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 7,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 8,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 9,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 10,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: 'ICT 자문 시스템 최고 관리자',
    },
    {
        index: 11,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
    {
        index: 12,
        id_employee: 'vywnsral1234',
        name: '김표준',
        department: '표준화전략팀',
        permissions: '권한없음',
    },
];

const rowData2 = [
    {
        permissionName: '정보화기 기본관리자',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 001',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 002',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 003',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
];

type RowData = {
    index: number;
    id_employee: string;
    name: string;
    department: string;
    permissions: string;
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
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
    const [modal3, setModal3] = useState(false);
    const [temporarySelected, setTemporarySelected] = useState<string[]>([]);
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
    const [checkboxState, setCheckboxState] = useState<{ [key: string]: boolean }>({});
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);

    const handleRowClick = (record: RowData) => {
        setSelectedRow(record);
        setShowDetailTable(true);
        setModal3(true);
    };
    const [formData, setFormData] = useState({
        index: '',
        id_employee: '',
        name: '',
        department: '',
        permissions: '',
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                index: '',
                id_employee: selectedRow.id_employee,
                name: selectedRow.name,
                department: selectedRow.department,
                permissions: selectedRow.permissions,
            });
        }
    }, [selectedRow]);

    const handleCheckboxChange = (permissionName: string, checked: boolean) => {
        setCheckboxState((prev) => ({ ...prev, [permissionName]: checked }));

        if (checked) {
            setTemporarySelected((prev) => [...prev, permissionName]);
        } else {
            setTemporarySelected((prev) => prev.filter((item) => item !== permissionName));
        }
    };

    const handleAddPermissions = () => {
        setSelectedPermissions((prev) => [...prev, ...temporarySelected]);
        setTemporarySelected([]);
    };

    const handleRemovePermission = (permissionName: string) => {
        setSelectedPermissions((prev) => prev.filter((name) => name !== permissionName));
        setCheckboxState((prev) => ({ ...prev, [permissionName]: false }));
    };

    return (
        <div className="panel mt-6">
            <>
                <h5 className="mb-5 text-lg font-semibold dark:text-white-light">
                    직원 권한 관리 <span className="text-red-500">(TTA 직원 목록)</span>
                </h5>
                <div className="datatables">
                    <DataTable
                        noRecordsText="No results match your search query"
                        highlightOnHover
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            { accessor: 'index', title: '순번', textAlign: 'center' },
                            {
                                accessor: 'id_employee',
                                title: 'ID',
                                textAlign: 'center',
                                render: (record) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => handleRowClick(record as RowData)} className="w-full text-left text-blue-500 underline">
                                            {(record as RowData).id_employee}
                                        </button>
                                    </div>
                                ),
                            },
                            { accessor: 'name', title: '이름', textAlign: 'center' },
                            { accessor: 'department', title: '소속', textAlign: 'center' },
                            {
                                accessor: 'permissions',
                                title: '부여된 권한명',
                                textAlign: 'center',
                                render: (record) => (
                                    <Tippy content={<TooltipContent />} placement="bottom" theme="custom-white">
                                        <div className="flex justify-center">
                                            <button className="w-full text-left">{(record as RowData).permissions}</button>
                                        </div>
                                    </Tippy>
                                ),
                            },
                        ]}
                        totalRecords={rowData.length}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        recordsPerPageOptions={PAGE_SIZES}
                        onRecordsPerPageChange={setPageSize}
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
                                                                value={formData.id_employee}
                                                                readOnly
                                                                className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">성명</div>
                                                        <div className="col-span-4 border-r border-t bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="sitename"
                                                                value={formData.name}
                                                                readOnly
                                                                className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">부서</div>
                                                        <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="sitename"
                                                                value={formData.department}
                                                                className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="mt-4">
                                                        <h2 className="mb-2 font-semibold">선택된 권한</h2>
                                                        <div className="mb-8 h-20 rounded border border-gray-300 p-2">
                                                            {selectedPermissions.map((permission, idx) => (
                                                                <div key={idx} className="mb-2 mr-2 inline-flex items-center rounded-lg border border-gray-300 bg-gray-100 px-2 py-1 text-sm">
                                                                    {permission}
                                                                    <button onClick={() => handleRemovePermission(permission)} className="ml-2 text-red-500 hover:text-red-700">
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
                                                        <DataTable
                                                            noRecordsText="No results match your search query"
                                                            highlightOnHover
                                                            className="table-hover whitespace-nowrap"
                                                            records={rowData2}
                                                            columns={[
                                                                { accessor: 'permissionName', title: '권한 명', textAlign: 'center' },
                                                                { accessor: 'createDate', title: '등록일', textAlign: 'center' },
                                                                { accessor: 'updateDate', title: '수정일', textAlign: 'center' },
                                                                {
                                                                    accessor: 'permissions',
                                                                    textAlign: 'center',
                                                                    title: '선택',
                                                                    render: (record) => (
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={checkboxState[record.permissionName] || false}
                                                                            onChange={(e) => handleCheckboxChange(record.permissionName, e.target.checked)}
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
