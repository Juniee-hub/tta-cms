'use client';
import { useApiPortals } from '@/services/portals';
import { LoginLog } from '@/types/portals/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { useState, useEffect } from 'react';
import { DataTableColumn } from 'mantine-datatable';

const LoginHistoryTable = () => {

    const { postGetLoginLogs } = useApiPortals();

    const [recordsData, setRecordsData] = useState<LoginLog[]>([]);

    const fetchLoginLogs = async () => {
        const response = await postGetLoginLogs({});
        setRecordsData(response.content);
    };

    useEffect(() => {
        fetchLoginLogs();
    }, []);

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
            <DataTableWrapper data={recordsData} columns={columns} paginationBool={false}/>
        </div>
    );
};

export default LoginHistoryTable;
