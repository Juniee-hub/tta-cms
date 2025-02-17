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

const defaultValue = {
    authId: 0,
    authName: '',
    cmsAuthMenuIds: [],
};

const cols = [
    { accessor: 'auth_name', title: '권한명' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
}

let fixedFilters = defaultFilters;

const PermissionsManagerListTable = () => {
    const { toast } = useToast();
    const [recordsData, setRecordsData] = useState<AuthInfo[]>([]);
    const [menus, setMenus] = useState<MenuItem[]>([]);
    const [modal3, setModal3] = useState(false);
    const [checkmodal, setModalCheck] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const pageSize = 20;

    const { postGetAuths, postGetAuth, postCreateAuth, postUpdateAuth, postDeleteAuth, postGetMenus } = useApiPortals();
    const [formData, setFormData] = useState<GetAuthResponse>(defaultValue);
    const [modeEdit, setModeEdit] = useState(false);
    const [authIdDel, setAuthIdDel] = useState<number>();
    const [deletedMenuIds, setDeletedMenuIds] = useState<number[]>([]);
    const [existMenuIds, setExistMenuIds] = useState<number[]>([]);


    const [sortStatus, setSortStatus] = useState<DataTableSortStatus<AuthInfo>>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});
    const [openSelectedSections, setOpenSelectedSections] = useState<{ [key: string]: boolean }>({});
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [editmode, setEditMode] = useState(false);
    
    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);


    useEffect(() => {
        // 모든 섹션을 기본적으로 열린 상태로 설정
        const initialOpenSections: { [key: string]: boolean } = {};
        menus.forEach(menu => {
            initialOpenSections[`system-${menu.cmsMenuId}`] = true;
        });
        setOpenSections(initialOpenSections);
        setOpenSelectedSections(initialOpenSections);
    }, [menus]);

    // 선택된 권한이 변경될 때마다 해당 섹션들을 자동으로 열어두기
    useEffect(() => {
        const selectedSections: { [key: string]: boolean } = {};
        menus.forEach(menu => {
            if (menu.subMenus && menu.subMenus.some(subMenu => 
                formData.cmsAuthMenuIds.includes(subMenu.cmsMenuId) ||
                subMenu.subMenus?.some(deepSubMenu => formData.cmsAuthMenuIds.includes(deepSubMenu.cmsMenuId))
            )) {
                selectedSections[`system-${menu.cmsMenuId}`] = true;
            }
        });
        setOpenSelectedSections(selectedSections);
    }, [formData.cmsAuthMenuIds, menus]);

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

    const handleMenuClick = (menu: MenuItem) => {
        console.log('메뉴 클릭:', menu.cmsMenuId);
        
        // 선택된 메뉴의 모든 상위 메뉴 ID를 찾는 함수
        const findParentMenuIds = (menus: MenuItem[], targetId: number, path: number[] = []): number[] | null => {
            for (const menu of menus) {
                if (menu.cmsMenuId === targetId) {
                    return path;
                }
                if (menu.subMenus) {
                    const result = findParentMenuIds(menu.subMenus, targetId, [...path, menu.cmsMenuId]);
                    if (result) {
                        return result;
                    }
                }
            }
            return null;
        };

        // 현재 메뉴의 모든 하위 메뉴 ID를 찾는 함수
        const findAllChildMenuIds = (menu: MenuItem): number[] => {
            let ids: number[] = [menu.cmsMenuId];
            if (menu.subMenus) {
                menu.subMenus.forEach(subMenu => {
                    ids = [...ids, ...findAllChildMenuIds(subMenu)];
                });
            }
            return ids;
        };
        setFormData(prev => {
            const parentIds = findParentMenuIds(menus, menu.cmsMenuId) || [];
            const childIds = findAllChildMenuIds(menu);
            const allIds = Array.from(new Set([...parentIds, ...childIds]));
            
            const newIds = Array.from(new Set([...prev.cmsAuthMenuIds, ...allIds]));
            console.log('선택된 메뉴 IDs:', newIds);
            return {
                ...prev,
                cmsAuthMenuIds: newIds
            };
        });
    };

    const handleSelectedMenuClick = (menu: MenuItem) => {
        console.log('선택된 메뉴 클릭 해제:', menu.cmsMenuId);
        
        // 현재 메뉴의 모든 하위 메뉴 ID를 찾는 함수
        const findAllChildMenuIds = (menu: MenuItem): number[] => {
            let ids: number[] = [menu.cmsMenuId];
            if (menu.subMenus) {
                menu.subMenus.forEach(subMenu => {
                    ids = [...ids, ...findAllChildMenuIds(subMenu)];
                });
            }
            return ids;
        };

        setFormData(prev => {
            const idsToRemove = findAllChildMenuIds(menu);
            const newIds = prev.cmsAuthMenuIds.filter(id => !idsToRemove.includes(id));
            console.log('남은 메뉴 IDs:', newIds);
            console.log('제거 메뉴 IDs:', idsToRemove);
            setDeletedMenuIds(prev => Array.from(new Set([...prev, ...idsToRemove])));
            return {
                ...prev,
                cmsAuthMenuIds: newIds
            };
        });
    };

    const renderSubMenu = (subMenus: MenuItem[], section: string) => {
        return (
            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                {subMenus.map((subMenu) => (
                    <li
                        key={`menu-${subMenu.cmsMenuId}`}
                        className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                    >
                        <div 
                            className={`cursor-pointer hover:text-blue-500 ${formData.cmsAuthMenuIds.includes(subMenu.cmsMenuId) ? 'text-gray-400' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!formData.cmsAuthMenuIds.includes(subMenu.cmsMenuId)) {
                                    handleMenuClick(subMenu);
                                }
                            }}
                        >
                            <span>{subMenu.cmsMenuNmKr}</span>
                        </div>
                        {subMenu.subMenus && subMenu.subMenus.length > 0 && (
                            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                {renderSubMenu(subMenu.subMenus, `${section}-${subMenu.cmsMenuId}`)}
                            </ul>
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
                    .filter((subMenu) => formData.cmsAuthMenuIds.includes(subMenu.cmsMenuId))
                    .map((subMenu) => (
                        <li
                            key={`menu-selected-${subMenu.cmsMenuId}`}
                            className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                        >
                            <div 
                                className="cursor-pointer hover:text-red-500"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectedMenuClick(subMenu);
                                }}
                            >
                                <span>{subMenu.cmsMenuNmKr}</span>
                            </div>
                            {subMenu.subMenus && subMenu.subMenus.length > 0 && (
                                <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                    {renderSubMenuSelected(subMenu.subMenus, `${section}-${subMenu.cmsMenuId}`)}
                                </ul>
                            )}
                        </li>
                    ))}
            </ul>
        );
    };

    const fetchAuths = async (page: number) => {
        setCreateMode(false);
        setEditMode(false);
        setDeleteMode(false);
        
        const requestData = {
            searchType : fixedFilters.searchType,
            keyword : fixedFilters.keyword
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
            setExistMenuIds(response.cmsAuthMenuIds);
        } catch (error) {
            console.log(error);
        }
    };

    const handleCreateAuth = async () => {
        setCreateMode(false);
        setModalCheck(false);
        const reqData = {
            authName: formData.authName,
            cmsMenuIds: formData.cmsAuthMenuIds,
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
        setEditMode(false);
        setModalCheck(false);
        
        formData.cmsAuthMenuIds = formData.cmsAuthMenuIds.filter(id => !existMenuIds.includes(id));

        const reqData = {
            authId: formData.authId,
            authName: formData.authName,
            addedCmsMenuIds: formData.cmsAuthMenuIds,
            deletedCmsMenuIds: deletedMenuIds,
        };
        try {
            await postUpdateAuth(reqData);
            setModal3(false);
            setFormData(defaultValue);
            setDeletedMenuIds([]);
            fetchAuths(currentPage);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteAuth = async () => {
        setDeleteMode(false);
        setModalCheck(false);
        try {
            if (!authIdDel) return;
            await postDeleteAuth({ authId: authIdDel });
            setModalCheck(false);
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


    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };
        fetchAuths(currentPage);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchAuths(currentPage);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchAuths(currentPage);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        // <div className="panel mt-6" onClick={(e) => e.stopPropagation()}>
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">권한명</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="권한명 검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button
                        className="btn btn-primary gap-2"
                        onClick={() => {
                            setCreateMode(true);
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
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'authName',
                                title: '권한명',
                                width: 100,
                                textAlign: 'center',
                                render: (record: AuthInfo) => (
                                    <div className="flex justify-center">
                                        <button onClick={(e) => {
                                            e.stopPropagation();
                                            setEditMode(true);
                                            setExistMenuIds([]);
                                            openUserDetail(record.authId);
                                        }} className="w-full text-center text-blue-500 underline">
                                            {record.authName}
                                        </button>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 50,
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0]
                            },
                            {
                                accessor: 'updatedDate',
                                title: '수정일',
                                width: 50,
                                textAlign: 'center',
                                render: (row) => row.updatedDate?.split('T')[0].split(' ')[0]
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                width: 50,
                                textAlign: 'center',
                                render: (record: AuthInfo) => (
                                    <div className="flex item-center justify-center">
                                        <button
                                            type="button"
                                            className="btn btn-danger text-nowrap"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setDeleteMode(true);
                                                setAuthIdDel(record.authId);
                                                setModalCheck(true);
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
                        minHeight={250}
                        withTableBorder={true}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setCurrentPage(1);
                                else if (control === 'last') setCurrentPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setCurrentPage(currentPage - 1);
                                else if (control === 'next') setCurrentPage(currentPage + 1);
                            }
                        })}
                    />

                    <Transition appear show={checkmodal} as={Fragment}>
                        <Dialog as="div" open={checkmodal} onClose={() => {
                                                                            setModalCheck(false);
                                                                            setCreateMode(false);
                                                                            setEditMode(false);
                                                                            setDeleteMode(false);
                        }}>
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
                                                onClick={() => setModalCheck(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] text-center">
                                                {deletemode ? '삭제 요청 확인' : createmode ? '등록 요청 확인' : '수정 요청 확인'}
                                            </div>
                                            <div className="p-5">
                                                <p className="text-center">
                                                    {deletemode ? '삭제를 진행하시겠습니까?' : createmode ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}
                                                </p>
                                                <div className="mt-8 flex items-center justify-center">
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                        if (deletemode) {
                                                            handleDeleteAuth();
                                                        } else if (createmode) {
                                                            handleCreateAuth();
                                                        } else {
                                                            handleUpdateAuth();
                                                        }
                                                    }}>
                                                        확인
                                                    </button>
                                                    <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
                                                        취소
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
                                setFormData(defaultValue);
                                setOpenSections({});
                                setOpenSelectedSections({});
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
                                                                                <li className="mb-2 pl-2">
                                                                                    <span 
                                                                                        className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold cursor-pointer"
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            toggleDropdown(`system-${menu.cmsMenuId}`);
                                                                                        }}
                                                                                    >
                                                                                        {openSections[`system-${menu.cmsMenuId}`] ? '-' : '+'}
                                                                                    </span>
                                                                                    <span className={`cursor-pointer ${formData.cmsAuthMenuIds.includes(menu.cmsMenuId) ? 'text-gray-400' : ''}`} onClick={(e) => {
                                                                                        e.stopPropagation();
                                                                                        handleMenuClick(menu);
                                                                                    }}>
                                                                                        {menu.cmsMenuNmKr}
                                                                                    </span>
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
                                                                        {(formData.cmsAuthMenuIds.includes(menu.cmsMenuId) || 
                                                                         (menu.subMenus && menu.subMenus.some(subMenu => 
                                                                            formData.cmsAuthMenuIds.includes(subMenu.cmsMenuId) ||
                                                                            subMenu.subMenus?.some(deepSubMenu => 
                                                                                formData.cmsAuthMenuIds.includes(deepSubMenu.cmsMenuId)
                                                                            )
                                                                         ))) && (
                                                                            <ul>
                                                                                <li className="mb-2 pl-2">
                                                                                    <span 
                                                                                        className="mr-2 inline-block h-4 w-4 cursor-pointer rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold"
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            toggleDropdownSelected(`system-${menu.cmsMenuId}`);
                                                                                        }}
                                                                                    >
                                                                                        {openSelectedSections[`system-${menu.cmsMenuId}`] ? '-' : '+'}
                                                                                    </span>
                                                                                    {formData.cmsAuthMenuIds.includes(menu.cmsMenuId) ? (
                                                                                        <span 
                                                                                            className="cursor-pointer hover:text-red-500"
                                                                                            onClick={(e) => {
                                                                                                e.stopPropagation();
                                                                                                handleSelectedMenuClick(menu);
                                                                                            }}
                                                                                        >
                                                                                            {menu.cmsMenuNmKr}
                                                                                        </span>
                                                                                    ) : (
                                                                                        <span>{menu.cmsMenuNmKr}</span>
                                                                                    )}
                                                                                    {openSelectedSections[`system-${menu.cmsMenuId}`] && menu.subMenus && renderSubMenuSelected(menu.subMenus, `system-${menu.cmsMenuId}`)}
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
                                                    {modeEdit ? (
                                                        <button type="button" className="btn btn-primary gap-2" onClick={() => setModalCheck(true)}>
                                                            수정
                                                        </button>
                                                    ) : (
                                                        <button type="button" disabled={!formData.authName} className="btn btn-primary gap-2" onClick={() => setModalCheck(true)}>
                                                            생성
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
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
