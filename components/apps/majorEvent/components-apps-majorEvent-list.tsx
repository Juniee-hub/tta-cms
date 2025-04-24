'use client';
import { UpdateFormButton, ListFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/portals';
import { UpdateCmsScheduleSiteFlagSchema, UpdateCmsScheduleSiteFlagType } from '@/types/apps/majorEvent/schema';
import { UpdateStdScheduleSiteRequest } from '@/types/parameters';
import { StdScheduleSite, StdScheduleSiteResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import { siteURL } from './siteData';
import Link from 'next/link';

const defaultValue = {
    showFlagId: 1,
    siteCodeId: 1,
    siteNameEng: '',
    siteNameKr: '',
    showFlag: 'Y',
};

const MajorEventListTable = () => {
    const [siteDisplayFlagModal, setSiteDisplayFlagModal] = useState(false);
    const [stdScheduleSites, setStdScheduleSites] = useState<StdScheduleSite[]>([]);
    const [formData, setFormData] = useState<StdScheduleSiteResponse>(defaultValue);
    const [isUpdateSiteModalOpen, setIsUpdateSiteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { postGetStdScheduleSites, postGetStdScheduleSite, postUpdateStdScheduleSite } = useApiPortals();

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset
    } = useForm<UpdateCmsScheduleSiteFlagType>({
        resolver: zodResolver(UpdateCmsScheduleSiteFlagSchema),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            showFlag: value,
        }));
    };

    const onSubmit = handleSubmit(async (data) => {
        if (siteDisplayFlagModal) {
            setIsUpdateSiteModalOpen(true);
        }
    });

    const fetchStdScheduleSites = async () => {
        try {
            const data = await postGetStdScheduleSites();
            setStdScheduleSites(data);
        } catch (err) {
            console.log({ err });
        }
    };

    const openDetailFlag = async (showFlagId: number) => {
        try {
            const data = await postGetStdScheduleSite({ showFlagId });
            setFormData(data);
            reset(data);
        } catch (err) {
            console.log({ err });
        }
        setSiteDisplayFlagModal(true);
    };

    const handleUpdateFlag = async () => {
        setIsUpdateSiteModalOpen(false);
        setIsLoading(true);

        try {
            const requestData: UpdateStdScheduleSiteRequest = {
                showFlagId: formData.showFlagId,
                showFlag: formData.showFlag,
            };

            const response = await postUpdateStdScheduleSite(requestData);
            console.log('Schedule site updated successfully:', response);

            fetchStdScheduleSites();

        } catch (error) {
            console.log('Error updating schedule site:', error);
        }
        
        setSiteDisplayFlagModal(false);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchStdScheduleSites();
    }, []);

    const site_columns = [
        {
            accessor: 'index',
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (_: StdScheduleSite, index: number) => <span>{index + 1}</span>,
        },
        {
            accessor: 'siteNameKr',
            title: '사이트명',
            width: 350,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center">
                    <Link href={siteURL('majorEvent', record)} className="underline text-blue-500 hover:text-blue-700">
                        {record.siteNameKr}
                    </Link>
                </div>
            ),
        },
        {
            accessor: 'showFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'details',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (record: StdScheduleSite) => (
                <div className="flex justify-center">
                    <EditButton text="수정" onClick={() => openDetailFlag(parseInt(record.showFlagId))} />
                </div>
            ),
        },
    ] as DataTableColumn<StdScheduleSite>[];

    return (
        <>
            <div className="panel mt-0">
                <DataTableWrapper data={stdScheduleSites} columns={site_columns} paginationBool={false} />
            </div>

            <Transition appear show={siteDisplayFlagModal} as={Fragment}>
                <Dialog
                    as="div"
                    open={siteDisplayFlagModal}
                    onClose={() => {
                        setSiteDisplayFlagModal(false);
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
                                    <ModalCloseButton handleCloseModal={() => setSiteDisplayFlagModal(false)} />
                                    <ModalTitle title={`주요 행사 표출 여부 수정`}/>
                                    {formData && (
                                        <div>
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input
                                                    label="사이트명"
                                                    id="siteNameKr"
                                                    value={formData.siteNameKr}
                                                    required
                                                    readOnly
                                                    maxLength={100}
                                                    count={false}
                                                />
                                                <FormField.Radio
                                                    label="표출 여부"
                                                    name="showFlag"
                                                    options={[
                                                        { label: '표출', value: 'Y' },
                                                        { label: '미표출', value: 'N' },
                                                    ]}
                                                    value={formData.showFlag as 'Y' | 'N'}
                                                    onChange={(value) => {
                                                        handleRadioChange(value);
                                                        setValue('showFlag', value);
                                                    }}
                                                    error={errors.showFlag?.message}
                                                    required
                                                />
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <ListFormButton text="목록" onClick={() => setSiteDisplayFlagModal(false)} />
                                                    <UpdateFormButton type="submit" text="수정" />
                                                </div>
                                            </form>
                                        </div>
                                    )}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isUpdateSiteModalOpen} onClose={() => setIsUpdateSiteModalOpen(false)} onConfirm={handleUpdateFlag} type="update" />
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default MajorEventListTable;
