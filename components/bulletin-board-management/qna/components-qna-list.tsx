'use client';

import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTableColumn } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import { useApiPortals } from '@/services/portals';
import { BoardSiteShow, BoardSiteShowResponse } from '@/types/portals/types';
import { BoardSiteShowRequest, BoardSiteShowUpdateRequest, GetBoardSiteShowsRequest, GetBoardsRequest } from '@/types/parameters';
import { ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { FormField } from '@/components/common/form/FormField';
import { siteURL } from '@/components/bulletin-board-management/siteData';
import CheckModal from '@/components/common/modal/check-modal';
import LoadingDialog from '@/components/common/form/Loading';

export const boardType = 14;

const ComponentsQnAList = () => {

    const [addContactModal, setAddContactModal] = useState<any>(false);

    const { postGetBoardSiteShows, postGetBoardSiteShow, postUpdateBoardSiteShow } = useApiPortals();
    const [boardSiteShows, setBoardSiteShows] = useState<BoardSiteShow[]>([]);
    const [boardSiteDetail, setBoardSiteDetail] = useState<BoardSiteShowResponse>();
    
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const handleTitleClick = async (showFlagId: number) => {
        setAddContactModal(true);
        const requestData: BoardSiteShowRequest = {
            boardType: boardType,
            showFlagId,
        };
        try {
            const response = await postGetBoardSiteShow(requestData);
            setBoardSiteDetail(response);
            console.log('Fetched Board Site Show:', response);
        } catch (error) {
            console.log('Error fetching board site show:', error);
        }
    };

    const openAddPublication = () => {
        setAddContactModal(!addContactModal);
    };

    const onUpdateNoticeSite = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        if (boardSiteDetail) {
            const requestData: BoardSiteShowUpdateRequest = {
                boardType: boardType,
                showFlagId: boardSiteDetail.showFlagId,
                showFlag: boardSiteDetail.showFlag,
            };
            try {
                const response = await postUpdateBoardSiteShow(requestData);
                fetchBoardSiteShows();
                console.log('Fetched Board Site Shows:', response);
            } catch (error) {
                console.log('Error fetching board site shows:', error);
            }
        }
        setAddContactModal(false);
        setIsLoading(false);
    };

    const fetchBoardSiteShows = async () => {
        
        const requestData: GetBoardSiteShowsRequest = {
            boardType: boardType,
        };

        try {
            const response = await postGetBoardSiteShows(requestData);
            setBoardSiteShows(response);
            console.log('Fetched Board Site Shows:', response);
        } catch (error) {
            console.log('Error fetching board site shows:', error);
        }
    };

    useEffect(() => {
        fetchBoardSiteShows();
    }, []);


    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'siteNameKr',
            title: '사이트명',
            textAlign: 'center',
            width: 250,
            render: (row: BoardSiteShow) => {
                return (
                    <Link href={siteURL('q&a', row)} className="underline text-blue-500 hover:text-blue-700">
                        {row.siteNameKr}
                    </Link>
                );
            },
        },
        {
            accessor: 'showFlag',
            title: '표출 여부',
            textAlign: 'center',
            width: 150,
        },
        {
            accessor: 'detail',
            title: '관리',
            textAlign: 'center',
            width: 100,
            render: (row: BoardSiteShow) => (
                <div className="flex justify-center">
                    <UpdateFormButton text="수정" className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => handleTitleClick(row.showFlagId)} />
                </div>
            ),
        },
    ] as DataTableColumn<BoardSiteShow>[];

    return (
        <div className="panel mt-0">
            <DataTableWrapper data={boardSiteShows} columns={columns} paginationBool={false} />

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
                                    
                                    {boardSiteDetail && (
                                        <div className="pt-4">
                                            <div className="">
                                                <div>
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Input
                                                            label="사이트명"
                                                            name="title"
                                                            value={boardSiteDetail.siteNameKr}
                                                            required
                                                            readOnly={true}
                                                            count={false}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Radio
                                                            label="표출 여부"
                                                            name="showFlag"
                                                            value={boardSiteDetail.showFlag as 'Y' | 'N'}
                                                            options={[
                                                                { label: '표출', value: 'Y' },
                                                                { label: '미표출', value: 'N' },
                                                            ]}
                                                            onChange={(value) => {
                                                                setBoardSiteDetail({
                                                                    ...boardSiteDetail,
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

export default ComponentsQnAList;
