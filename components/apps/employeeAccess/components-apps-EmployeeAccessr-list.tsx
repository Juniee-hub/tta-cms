'use client';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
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

const EmployeeAccessListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);

    return (
        <div className="panel mt-6">
            <h5 className="mb-5 text-lg font-semibold dark:text-white-light">Basic</h5>
            <div className="datatables">
                <DataTable
                    noRecordsText="No results match your search query"
                    highlightOnHover
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        { accessor: 'index', title: '순번' },
                        { accessor: 'id_employee', title: 'ID' },
                        { accessor: 'name', title: '이름' },
                        { accessor: 'department', title: '소속' },
                        { accessor: 'permissions', title: '부여된 권한명' },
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
        </div>
    );
};

export default EmployeeAccessListTable;
