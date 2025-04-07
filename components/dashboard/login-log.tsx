'use client';
import { useApiPortals } from '@/services/portals';
import { LoginLog } from '@/types/portals/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { useState, useEffect } from 'react';
import { DataTableColumn } from 'mantine-datatable';

const LoginHistoryTable = () => {

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const { postGetLoginLogs } = useApiPortals();
    const [recordsData, setRecordsData] = useState<LoginLog[]>([]);
    const [dateRange, setDateRange] = useState<{
        startDate: string;
        endDate: string;
    }>({
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 9 * 60 * 60 * 1000).toISOString(), // 7일 전 (UTC -> KTC 한국 시간)
        endDate: new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString(), // 오늘 (UTC -> KTC 한국 시간)
    });

    const fetchLoginLogs = async () => {

        const request = {
            searchType: 'loginDate',
            keyword: null,
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
        }

        try {
            const response = await postGetLoginLogs(request, page - 1, pageSize);
            setTotalRecords(response.totalElements);
            setRecordsData(response.content);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchLoginLogs();
    }, [page]);

    const columns = [
        { 
            accessor: 'loginId', 
            title: '로그인아이디',
            width: 50,
            textAlign: 'center',
        },
        { 
            accessor: 'loginDate', 
            title: '로그인일시' ,
            width: 100,
            textAlign: 'center',
            render: (row: LoginLog) => {
                return (
                    <div>
                        {row.loginDate? row.loginDate.split('T')[0] + ' ' + row.loginDate.split('T')[1].slice(0, 5) : ''}
                    </div>
                );
            }
        },
        { 
            accessor: 'logoutDate', 
            title: '로그아웃일시' ,
            width: 100,
            textAlign: 'center',
            render: (row: LoginLog) => {
                return (
                    <div>
                        {row.logoutDate? row.logoutDate.split('T')[0] + ' ' + row.logoutDate.split('T')[1].slice(0, 5) : ''}
                    </div>
                );
            }
        },
    ] as DataTableColumn<LoginLog>[];

    return (
        <div className="panel mt-0">
            <h4 className="mb-5 text-xl font-semibold dark:text-white-light">로그인 이력</h4>
            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />
        </div>
    );
};

export default LoginHistoryTable;
