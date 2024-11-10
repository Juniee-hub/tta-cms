'use client';
import Tippy from '@tippyjs/react';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import 'tippy.js/dist/tippy.css';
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
        permissionName: '권한 명 00',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        createDate: '2024.10.28',
        updateDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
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
    <div className=" flex flex-col gap-1 text-sm text-black bg-white p-2">
        {/* 10 dòng chữ đen */}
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

        <p className="text-red-600 text-xs mt-2">• 권한명 호버시 내부 권한 확인 가능</p>
        <p className="text-red-600 text-xs">• 클릭시 해당권한 관리로 이동</p>
    </div>
);

const EmployeeAccessListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);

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
    };
    const [formData, setFormData] = useState({
        index: "",
        id_employee: "",
        name: "",
        department: "",
        permissions: "",
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                index: "",
                id_employee: selectedRow.id_employee,
                name: selectedRow.name,
                department: selectedRow.department,
                permissions: selectedRow.permissions,
            });
        }
    }, [selectedRow]);

    const [selectedPermissions, setSelectedPermissions] = useState([
        '정보화팀 기본 관리자',
    ]);

    const handleRemove = (permission) => {
        setSelectedPermissions(selectedPermissions.filter(item => item !== permission));
    };

    const handleClickhidden = () => {
        setHidden(!hidden)
    }

    return (
        <div className="panel mt-6">
            {!showDetailTable ? (
                <>
                    <h5 className="mb-5 text-lg font-semibold dark:text-white-light">직원 권한 관리 <span className='text-red-500'>(TTA 직원 목록)</span></h5>
                    <div className="datatables">
                        <DataTable
                            noRecordsText="No results match your search query"
                            highlightOnHover
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            columns={[
                                { accessor: 'index', title: '순번' },
                                {
                                    accessor: 'id_employee', title: 'ID',
                                    render: (record) => (
                                        <button
                                            onClick={() => handleRowClick(record as RowData)}
                                            className="w-full text-left"
                                        >
                                            {(record as RowData).id_employee}
                                        </button>
                                    ),
                                },
                                { accessor: 'name', title: '이름' },
                                { accessor: 'department', title: '소속' },
                                {
                                    accessor: 'permissions',
                                    title: '부여된 권한명',
                                    render: (record) => (
                                        <Tippy content={<TooltipContent />} placement="bottom" theme="custom-white">
                                            <button
                                                onClick={() => handleRowClick(record as RowData)}
                                                className="w-full text-left"
                                            >
                                                {(record as RowData).permissions}
                                            </button>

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
                    </div>
                </>
            ) : (
                <>
                    <div>
                        <div className="grid grid-cols-5 gap-px bg-gray-200 mb-8">
                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">회원 ID</div>
                            <div className="col-span-4 p-2 bg-white border-t border-r">
                                <input
                                    type="text"
                                    name="sitename"
                                    value={formData.id_employee}
                                    readOnly
                                    className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                />
                            </div>
                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">성명</div>
                            <div className="col-span-4 p-2 bg-white border-t border-r">
                                <input
                                    type="text"
                                    name="sitename"
                                    value={formData.name}
                                    readOnly
                                    className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                />
                            </div>
                            <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">부서</div>
                            <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                                <input
                                    type="text"
                                    name="sitename"
                                    value={formData.department}
                                    className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                />
                            </div>
                        </div>
                        {hidden && (
                            <div className="p-4">
                                <h2 className="font-semibold mb-2">선택된 권한</h2>
                                <div className="border border-gray-300 p-2 rounded h-20 mb-8">
                                    {selectedPermissions.map(permission => (
                                        <span
                                            key={permission}
                                            className="inline-flex items-center bg-gray-100 border border-gray-300 text-sm rounded-lg px-2 py-1 mr-2 mb-2"
                                        >
                                            {permission}
                                            <button
                                                onClick={() => handleRemove(permission)}
                                                className="ml-2 text-gray-500 hover:text-red-500"
                                            >
                                                X
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>)}
                        <h5 className="mb-5 text-md font-semibold dark:text-white-light">권한 추가</h5>
                        <div className="w-full">
                            <div className="flex mb-8">
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" />

                                <button type="button" className="btn btn-outline-primary bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none text-nowrap">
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
                                    { accessor: 'permissionName', title: '권한 명' },
                                    { accessor: 'createDate', title: '등록일' },
                                    { accessor: 'updateDate', title: '수정일' },
                                    {
                                        accessor: 'permissions',
                                        title: '선택',
                                        render: () => (
                                            <input
                                                type="checkbox"
                                            />
                                        ),
                                    },
                                ]}
                                minHeight={200}
                            />
                            <div className="gap-2 flex justify-end">
                                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded" onClick={handleClickhidden}>
                                    선택항목 추가
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end items-center my-4 gap-2">
                        <button type="button" className="border rounded-md px-5 py-1.5">
                            목록
                        </button>
                        <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white">
                            수정
                        </button>
                    </div>
                </>

            )}
        </div>
    );
};

export default EmployeeAccessListTable;
