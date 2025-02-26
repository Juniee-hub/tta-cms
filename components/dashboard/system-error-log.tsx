'use client';
import IconPlus from '@/components/icon/icon-plus';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { BannerRequestDTO, BannerRequestUpdateDTO } from '@/types/parameters';
import { Banner, GetSystemErrorLogResponse, LoginLog, SystemErrorLog } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import Image from 'next/image';
import { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import 'tippy.js/dist/tippy.css';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MainBannerFormSchema, MainBannerFormType, MainBannerUpdateFormSchema, MainBannerUpdateFormType } from '@/types/apps/mainbannerManager/schema';
import { FormField } from '@/components/common/form/FormField';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { TextFilter } from '@/components/common/search/text-filter';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton } from '@/components/common/button/form';
import { FileAttachmentButton, FileChangeButton, FileDeleteButton } from '@/components/common/button/file';
import CheckModal from '@/components/common/modal/check-modal';
import Tippy from '@tippyjs/react';
import { UnderlineButton } from '@/components/common/datatable/button';


const SystemErrorLogTable = () => {

    const { postGetErrorLogs, postGetErrorLog } = useApiPortals();
    const [recordsData, setRecordsData] = useState<SystemErrorLog[]>([]);
    const [modal, setModal] = useState(false);
    const [detailErrorLog, setDetailErrorLog] = useState<GetSystemErrorLogResponse>({} as GetSystemErrorLogResponse);

    const TooltipContent = ({ errorDetail }: { errorDetail: string }) => (
        <div className="flex flex-col gap-1 bg-white p-2 text-sm text-black">
            <p className="whitespace-pre-wrap break-words">
                {errorDetail || '상세 내용이 없습니다.'}
            </p>
        </div>
    );

    const fetchSystemErrorLogs = async () => {
        const response = await postGetErrorLogs({});
        try {
            setRecordsData(response.content);
        } catch (err) {
            console.error(err);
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
            console.error(err);
        }

        setModal(true);

    };

    useEffect(() => {
        fetchSystemErrorLogs();
    }, []);


    const columns = [
        { 
            accessor: 'className', 
            title: '발생 클래스',
            width: 125,
            textAlign: 'center',
            render: (row: SystemErrorLog) => (
                <Tippy
                    content={<TooltipContent errorDetail={row.className} />}
                    placement="bottom"
                    theme="custom-white"
                    interactive
                >
                    <span>
                        <UnderlineButton 
                            onClick={() => { fetchDetailErrorLog(row.errorId) }} 
                            text={row.className.split('.').pop() || row.className} 
                        />
                    </span>
                </Tippy>
            )
        },
        { 
            accessor: 'reason', 
            title: '에러 사유' ,
            width: 75,
            textAlign: 'center',
            render: (row: SystemErrorLog) => (
                <div className='text-left'>
                    {row.reason}
                </div>
            )
        },
        { 
            accessor: 'createdDate', 
            title: '에러 발생 일시' ,
            width: 50,
            textAlign: 'center',
            render: (row: SystemErrorLog) => (
                <div>
                    {row.createdDate? row.createdDate.split('T')[0] + ' ' + row.createdDate.split('T')[1].slice(0, 5) : ''}
                </div>
            )
        },
    ] as DataTableColumn<SystemErrorLog>[];

    return (
        <div className="panel mt-6">

            <h4 className="mb-5 text-xl font-semibold dark:text-white-light">시스템 에러 로그</h4>

            <DataTableWrapper data={recordsData} columns={columns} paginationBool={false} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={() => {
                        setModal(false);
                    }}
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                    <>
                                        <div>
                                            <div className="p-5">
                                                <FormField.Input
                                                    label="발생 클래스"
                                                    id="className"
                                                    value={detailErrorLog.className}
                                                    count={false}
                                                />
                                                <FormField.Input
                                                    label="에러 사유"
                                                    id="reason"
                                                    value={detailErrorLog.reason}
                                                    count={false}
                                                />
                                                <FormField.Input
                                                    label="에러 발생 일시"
                                                    id="createdDate"
                                                    value={detailErrorLog.createdDate}
                                                    count={false}
                                                />
                                                <FormField.TextArea
                                                    label="에러 상세"
                                                    id="stackTrace"
                                                    value={detailErrorLog.stackTrace}
                                                    rows={20}
                                                    count={false}
                                                />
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
