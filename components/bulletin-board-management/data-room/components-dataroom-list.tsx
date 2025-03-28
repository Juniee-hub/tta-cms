'use client';

import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTableColumn } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import { useApiPortals } from '@/services/portals';
import { NoticeSiteShow, NoticeSiteShowResponse } from '@/types/portals/types';
import { NoticeSiteShowRequest, NoticeSiteShowUpdateRequest, GetBoardsRequest } from '@/types/parameters';
import { ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { FormField } from '@/components/common/form/FormField';
import { siteData } from '@/components/bulletin-board-management/siteData';
import CheckModal from '@/components/common/modal/check-modal';
import LoadingDialog from '@/components/common/form/Loading';

const ComponentsDataRoomList = () => {

    const [addContactModal, setAddContactModal] = useState<any>(false);

    const { postGetNoticeSiteShows, postGetNoticeSiteShow, postUpdateNoticeSiteShow } = useApiPortals();
    const [noticeSiteShows, setNoticeSiteShows] = useState<NoticeSiteShow[]>([]);
    const [noticeSiteDetail, setNoticeSiteDetail] = useState<NoticeSiteShowResponse>();
    
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const handleTitleClick = async (showFlagId: number) => {
        setAddContactModal(true);
        const requestData: NoticeSiteShowRequest = {
            showFlagId,
        };
        try {
            const response = await postGetNoticeSiteShow(requestData);
            setNoticeSiteDetail(response);
            console.log('Fetched Notice Site Show:', response);
        } catch (error) {
            console.log('Error fetching notice site show:', error);
        }
    };

    const openAddPublication = () => {
        setAddContactModal(!addContactModal);
    };

    const onUpdateNoticeSite = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        if (noticeSiteDetail) {
            const requestData: NoticeSiteShowUpdateRequest = {
                showFlagId: noticeSiteDetail.showFlagId,
                showFlag: noticeSiteDetail.showFlag,
            };
            try {
                const response = await postUpdateNoticeSiteShow(requestData);
                fetchNoticeSiteShows();
                console.log('Fetched Notice Site Shows:', response);
            } catch (error) {
                console.log('Error fetching notice site shows:', error);
            }
        }
        setAddContactModal(false);
        setIsLoading(false);
    };

    const fetchNoticeSiteShows = async () => {
        try {
            const response = await postGetNoticeSiteShows();
            setNoticeSiteShows(response);
            console.log('Fetched Notice Site Shows:', response);
        } catch (error) {
            console.log('Error fetching notice site shows:', error);
        }
    };

    useEffect(() => {
        fetchNoticeSiteShows();
    }, []);


    const columns = [
        {
            accessor: 'showFlagId',
            title: '번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'siteNameEng',
            title: '사이트명',
            textAlign: 'center',
            width: 250,
            render: (row: NoticeSiteShow) => {
                const matchingRow = siteData('data-room').find((item) => item.title === row.siteNameEng);
                if (matchingRow) {
                    return (
                        <Link href={matchingRow.detail} className="underline text-blue-500 hover:text-blue-700">
                            {row.siteNameEng}
                        </Link>
                    );
                }
                return row.siteNameEng;
            },
        },
        {
            accessor: 'showFlag',
            title: '표출여부',
            textAlign: 'center',
            width: 150,
        },
        {
            accessor: 'detail',
            title: '관리',
            textAlign: 'center',
            width: 100,
            render: (row: NoticeSiteShow) => (
                <div className="flex justify-center">
                    {/* <UpdateFormButton text="수정" className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => handleTitleClick(row.showFlagId)} disabled={true}/> */}
                    <UpdateFormButton text="수정" className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => tempToolTip()} />
                </div>
            ),
        },
    ] as DataTableColumn<NoticeSiteShow>[];

    const tempToolTip = () => {
        alert("관리 부분은 API 개발/수정 후 기능 추가 예정입니다.");
    };

    return (
        <div className="panel mt-0">
            <DataTableWrapper data={noticeSiteShows} columns={columns} paginationBool={false} />

            <Transition appear show={addContactModal} as={Fragment}>
                <Dialog as="div" open={addContactModal} onClose={openAddPublication} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-[black]/60" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center px-4 py-8">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={openAddPublication} />
                                    
                                    <ModalTitle title="사이트 상세" />
                                    
                                    {noticeSiteDetail && (
                                        <div className="pt-4">
                                            <div className="">
                                                <div>
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Input
                                                            label="사이트명"
                                                            name="title"
                                                            value={noticeSiteDetail.siteNameEng}
                                                            required
                                                            readOnly={true}
                                                            count={false}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Radio
                                                            label="표출 여부"
                                                            name="showFlag"
                                                            value={noticeSiteDetail.showFlag as 'Y' | 'N'}
                                                            options={[
                                                                { label: '표출', value: 'Y' },
                                                                { label: '미표출', value: 'N' },
                                                            ]}
                                                            onChange={(value) => {
                                                                setNoticeSiteDetail({
                                                                    ...noticeSiteDetail,
                                                                    showFlag: value as 'Y' | 'N',
                                                                });
                                                            }}
                                                            required
                                                        />
                                                    </div>

                                                    <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                        <ListFormButton text="목록" onClick={openAddPublication} />
                                                        <UpdateFormButton text="수정" onClick={() => setIsUpdateModalOpen(true)} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={onUpdateNoticeSite} type="update" />

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ComponentsDataRoomList;
