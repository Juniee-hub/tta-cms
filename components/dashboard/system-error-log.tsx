'use client';
import { useApiPortals } from '@/services/portals';
import { GetSystemErrorLogResponse, SystemErrorLog } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { FormField } from '@/components/common/form/FormField';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ListFormButton } from '@/components/common/button/form';
import { UnderlineButton } from '@/components/common/datatable/button';

const SystemErrorLogTable = () => {

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    const { postGetErrorLogs, postGetErrorLog } = useApiPortals();
    const [recordsData, setRecordsData] = useState<SystemErrorLog[]>([]);
    const [modal, setModal] = useState(false);
    const [detailErrorLog, setDetailErrorLog] = useState<GetSystemErrorLogResponse>({} as GetSystemErrorLogResponse);
    const [dateRange, setDateRange] = useState<{
        startDate: string;
        endDate: string;
    }>({
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 9 * 60 * 60 * 1000).toISOString(), // 7일 전 (UTC -> KTC 한국 시간)
        endDate: new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString(), // 오늘 (UTC -> KTC 한국 시간)
    });

    const fetchSystemErrorLogs = async () => {

        const request = {
            searchType: 'createdDate',
            keyword: null,
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
        };

        try {
            const response = await postGetErrorLogs(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchDetailErrorLog = async (errorId: number) => {
        const request = {
            errorId: errorId,
        };

        try {
            const response = await postGetErrorLog(request);
            setDetailErrorLog(response);
        } catch (err) {
            console.log(err);
        }

        setModal(true);
    };

    useEffect(() => {
        fetchSystemErrorLogs();
    }, [page]);

    const columns = [
        {
            accessor: 'className',
            title: '발생 클래스',
            width: 125,
            textAlign: 'center',
            render: (row: SystemErrorLog) => (
                <div className="whitespace-pre-wrap break-words">
                    <UnderlineButton
                        onClick={() => {
                            fetchDetailErrorLog(row.errorId);
                    }}
                        text={row.className}
                    />
                </div>
            ),
        },
        {
            accessor: 'reason',
            title: '에러 사유',
            width: 75,
            textAlign: 'center',
            render: (row: SystemErrorLog) => <div className="text-left">{row.reason}</div>,
        },
        {
            accessor: 'createdDate',
            title: '에러 발생 일시',
            width: 50,
            textAlign: 'center',
            render: (row: SystemErrorLog) => <div>{row.createdDate ? row.createdDate.split('T')[0] + ' ' + row.createdDate.split('T')[1].slice(0, 5) : ''}</div>,
        },
    ] as DataTableColumn<SystemErrorLog>[];

    return (
        <div className="panel mt-0">
            <h4 className="mb-5 text-xl font-semibold dark:text-white-light">시스템 에러 로그</h4>

            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={() => {
                        setModal(false);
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
                                    <>
                                        <div>
                                            <div className="">
                                                <FormField.Input label="발생 클래스" id="className" value={detailErrorLog.className} count={false} />
                                                <FormField.Input label="에러 사유" id="reason" value={detailErrorLog.reason} count={false} />
                                                <FormField.Input label="에러 발생 일시" id="createdDate" value={detailErrorLog.createdDate} count={false} />
                                                <FormField.TextArea label="에러 상세" id="stackTrace" value={detailErrorLog.stackTrace} rows={20} count={false} />
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                text="닫기"
                                                onClick={() => {
                                                    setModal(false);
                                                }}
                                            />
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default SystemErrorLogTable;
