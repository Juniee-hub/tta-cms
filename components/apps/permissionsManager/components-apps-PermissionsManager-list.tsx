'use client';

import IconPlus from '@/components/icon/icon-plus';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/portals';
import { AuthInfo, AuthInfoResponse, GetAuthResponse, MenuItem } from '@/types/portals/types';
import { useToast } from '@/hooks/use-toast';
import { includes } from 'lodash';

const rowData = [
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
];

const defaultValue = {
    authId: 0,
    authName: '',
    cmsAuthMenuIds: [],
};

const PermissionsManagerListTable = () => {
    const { toast } = useToast();
    const [recordsData, setRecordsData] = useState<AuthInfo[]>([]);
    const [menus, setMenus] = useState<MenuItem[]>([]);
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const pageSize = 20;

    const { postGetAuths, postGetAuth, postCreateAuth, postUpdateAuth, postDeleteAuth, postGetMenus } = useApiPortals();
    const [formData, setFormData] = useState<GetAuthResponse>(defaultValue);
    const [modeEdit, setModeEdit] = useState(false);
    const [authIdDel, setAuthIdDel] = useState<number>();

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus<AuthInfo>>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});
    const [openSelectedSections, setOpenSelectedSections] = useState<{ [key: string]: boolean }>({});

    const toggleDropdown = (section: string) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const toggleDropdownSelected = (section: string) => {
        setOpenSelectedSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const renderSubMenu = (subMenus: MenuItem[], section: string) => {
        return (
            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                {subMenus.map((subMenu) => (
                    <li
                        key={`menu-${subMenu.cmsMenuId}`}
                        className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                    >
                        {subMenu.cmsMenuNmKr}
                        {subMenu.subMenus && subMenu.subMenus.length > 0 && (
                            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">{renderSubMenu(subMenu.subMenus, `${section}-${subMenu.cmsMenuId}`)}</ul>
                        )}
                    </li>
                ))}
            </ul>
        );
    };

    const renderSubMenuSelected = (subMenus: MenuItem[], section: string) => {
        return (
            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                {subMenus
                    .filter((subMenu) => formData.cmsAuthMenuIds.includes(subMenu.cmsMenuId)) // Filter based on cmsAuthMenuIds
                    .map((subMenu) => (
                        <li
                            key={`menu-selected-${subMenu.cmsMenuId}`}
                            className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                        >
                            {subMenu.cmsMenuNmKr}
                            {subMenu.subMenus && subMenu.subMenus.length > 0 && (
                                <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">{renderSubMenuSelected(subMenu.subMenus, `${section}-${subMenu.cmsMenuId}`)}</ul>
                            )}
                        </li>
                    ))}
            </ul>
        );
    };

    const fetchAuths = async (page: number) => {
        
        const requestData = {
            searchType : "",
            keyword : ""
        }

        try {
            const response = await postGetAuths(requestData, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchMenus = async () => {
        try {
            const response = await postGetMenus({});
            setMenus(response);
        } catch (error) {
            console.log(error);
        }
    };

    const openUserDetail = async (authId: number) => {
        setModal3(true);
        setModeEdit(true);
        try {
            const response = await postGetAuth({ authId });
            setFormData(response);
        } catch (error) {
            console.log(error);
        }
    };

    const handleCreateAuth = async () => {
        const reqData = {
            authName: formData.authName,
            cmsMenuIds: [1, 2, 3, 4, 5, 6],
        };
        try {
            await postCreateAuth(reqData);
            setModal3(false);
            setFormData(defaultValue);
            fetchAuths(currentPage);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.log(error);
        }
    };

    const handleUpdateAuth = async () => {
        const reqData = {
            authId: formData.authId,
            authName: formData.authName,
            addedCmsMenuIds: [7, 8, 9, 10],
            deletedCmsMenuIds: [1, 2, 3, 4, 5, 6],
        };
        try {
            await postUpdateAuth(reqData);
            setModal3(false);
            setFormData(defaultValue);
            fetchAuths(currentPage);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteAuth = async () => {
        try {
            if (!authIdDel) return;
            await postDeleteAuth({ authId: authIdDel });
            setModalDel(false);
            fetchAuths(currentPage);
            toast({
                title: 'Delete Success',
            });
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAuths(currentPage);
    }, [currentPage]);

    useEffect(() => {
        fetchMenus();
    }, []);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button
                        className="btn btn-primary gap-2"
                        onClick={() => {
                            setModal3(true);
                            setFormData(defaultValue);
                            setModeEdit(false);
                        }}
                    >
                        <IconPlus />
                        권한 생성
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<AuthInfo>
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            {
                                accessor: 'authName',
                                title: '권한 명',
                                sortable: true,
                                textAlign: 'center',
                                render: (record: AuthInfo) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => openUserDetail(record.authId)} className="w-full text-center text-blue-500 underline">
                                            {record.authName}
                                        </button>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                sortable: true,
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0]
                            },
                            {
                                accessor: 'updatedDate',
                                title: '수정일',
                                sortable: true,
                                textAlign: 'center',
                                render: (row) => row.updatedDate?.split('T')[0].split(' ')[0]
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                sortable: true,
                                textAlign: 'center',
                                render: (record: AuthInfo) => (
                                    <div className="flex item-center justify-center">
                                        <button
                                            type="button"
                                            className="btn btn-danger text-nowrap"
                                            onClick={() => {
                                                setModalDel(true);
                                                setAuthIdDel(record.authId);
                                            }}
                                        >
                                            삭제
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={currentPage}
                        onPageChange={setCurrentPage}
                        sortStatus={sortStatus}
                        onSortStatusChange={setSortStatus}
                        minHeight={200}
                        withTableBorder={true}
                    />
                    <Transition appear show={modaldel} as={Fragment}>
                        <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setModalDel(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Confirm Delete</div>
                                            <div className="p-5">
                                                <p>Do you want delete item?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                        Cancel
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleDeleteAuth}>
                                                        OK
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal3}
                            onClose={() => {
                                setModal3(false);
                                setModeEdit(false);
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
                                                <div className="flex items-center justify-center">
                                                    <label className="w-24 font-bold text-gray-800">권한 명</label>
                                                    <input
                                                        name="authName"
                                                        type="text"
                                                        required
                                                        value={formData.authName}
                                                        placeholder="권한 명 입력"
                                                        className="max-w-[40rem] flex-1 rounded-sm border border-gray-300 p-1 focus:border-blue-500 focus:outline-none"
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, authName: e.target.value }))}
                                                    />
                                                </div>
                                                <div className="flex justify-center space-x-4 p-6">
                                                    <div className="w-2/3 border border-gray-300">
                                                        <div className="border-b border-gray-300 bg-gray-200 py-2 text-center text-lg font-bold">권한 선택</div>
                                                        <div className="p-2 text-sm text-red-500">*권한항목을 클릭하면 선택된 권한으로 이동합니다.</div>
                                                        <div className="bg-gray-50 p-4 text-sm">
                                                            <ul className="list-none">
                                                                {menus.map((menu) => (
                                                                    <li key={menu.cmsMenuId} className="mb-1">
                                                                        <span className="mb-2 inline-block">-{menu.cmsMenuNmKr}</span>
                                                                        {menu.subMenus && menu.subMenus.length > 0 && (
                                                                            <ul>
                                                                                <li className="mb-2 cursor-pointer pl-2" onClick={() => toggleDropdown(`system-${menu.cmsMenuId}`)}>
                                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                                        {openSections[`system-${menu.cmsMenuId}`] ? '-' : '+'}
                                                                                    </span>
                                                                                    {menu.cmsMenuNmKr}
                                                                                    {openSections[`system-${menu.cmsMenuId}`] && renderSubMenu(menu.subMenus, `system-${menu.cmsMenuId}`)}
                                                                                </li>
                                                                            </ul>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <button className="text-2xl text-gray-500">↔</button>
                                                    </div>
                                                    <div className="w-2/3 border border-gray-300">
                                                        <div className="border-b border-gray-300 bg-gray-200 py-2 text-center text-lg font-bold">선택된 권한</div>
                                                        <div className="p-2 text-sm text-red-500">*권한항목을 클릭하면 선택된 권한에서 삭제됩니다.</div>
                                                        <div className="bg-gray-50 p-4 text-sm">
                                                            <ul className="list-none">
                                                                {menus.map((menu) => (
                                                                    <li key={menu.cmsMenuId} className="mb-1">
                                                                        <span className="mb-2 inline-block">-{menu.cmsMenuNmKr}</span>
                                                                        {menu.subMenus && menu.subMenus.length > 0 && (
                                                                            <ul>
                                                                                <li className="mb-2 cursor-pointer pl-2" onClick={() => toggleDropdownSelected(`system-${menu.cmsMenuId}`)}>
                                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                                        {openSelectedSections[`system-${menu.cmsMenuId}`] ? '-' : '+'}
                                                                                    </span>
                                                                                    {menu.cmsMenuNmKr}
                                                                                    {openSelectedSections[`system-${menu.cmsMenuId}`] &&
                                                                                        renderSubMenuSelected(menu.subMenus, `system-${menu.cmsMenuId}`)}
                                                                                </li>
                                                                            </ul>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    {modeEdit ? (
                                                        <button type="button" className="btn btn-primary gap-2" onClick={handleUpdateAuth}>
                                                            수정
                                                        </button>
                                                    ) : (
                                                        <button type="button" disabled={!formData.authName} className="btn btn-primary gap-2" onClick={handleCreateAuth}>
                                                            생성
                                                        </button>
                                                    )}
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

export default PermissionsManagerListTable;
