'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton, DeleteFormButton } from '@/components/common/button/form';
import { UnderlineButton, DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { CreateCmsAuthSchema, CreateCmsAuthType, UpdateCmsAuthSchema, UpdateCmsAuthType } from '@/types/apps/permissionsManager/schema';
import { AuthInfo, CMSMenuItem, GetAuthResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';


const defaultValue = {
    authId: 0,
    authName: '',
    cmsAuthMenus: [],
};

const cols = [{ accessor: 'auth_name', title: '권한명' }];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilters = defaultFilters;

// MenuItem 인터페이스 업데이트
interface MenuItem {
    cmsMenuId: number;     // menuId로 매핑
    cmsMenuNmKr: string;   // menuName으로 매핑
    upMenuId: number | null;
    displayOrder: number;
    subMenus?: MenuItem[];
}

const PermissionsManagerListTable = () => {
    const { toast } = useToast();
    const [recordsData, setRecordsData] = useState<AuthInfo[]>([]);
    const [menus, setMenus] = useState<MenuItem[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const pageSize = 10;

    const { postGetAuths, postGetAuth, postCreateAuth, postUpdateAuth, postDeleteAuth, postGetCmsMenus } = useApiPortals();
    const [formData, setFormData] = useState<GetAuthResponse>(defaultValue);
    const [authIdDel, setAuthIdDel] = useState<number>();
    const [deletedMenuIds, setDeletedMenuIds] = useState<number[]>([]);
    const [existMenuIds, setExistMenuIds] = useState<number[]>([]);
    const [menuORG, setMenuORG] = useState<CMSMenuItem[]>([]);

    const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});
    const [openSelectedSections, setOpenSelectedSections] = useState<{ [key: string]: boolean }>({});
    const [editmode, setEditmode] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [modalOpen, setModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateCmsAuthType | CreateCmsAuthType>({
        resolver: zodResolver(editmode ? (UpdateCmsAuthSchema as any) : (CreateCmsAuthSchema as any)),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchAuths = async (page: number) => {
        const requestData = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postGetAuths(requestData, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    // CMS 메뉴 계층 구조 생성 함수
    const buildCmsMenuTreeStructure = (menus: any[]): MenuItem[] => {
        const menuMap: Record<number, MenuItem> = {};
        const rootMenus: MenuItem[] = [];

        // 모든 메뉴를 map에 저장
        menus.forEach(menu => {
            menuMap[menu.menuId] = { 
                cmsMenuId: menu.menuId,
                cmsMenuNmKr: menu.menuName,
                upMenuId: menu.upMenuId,
                displayOrder: menu.displayOrder,
                subMenus: [] 
            };
        });

        // 각 메뉴를 순회하며 부모 메뉴에 subMenus로 추가
        menus.forEach(menu => {
            if (menu.upMenuId !== null && menuMap[menu.upMenuId]) {
                menuMap[menu.upMenuId].subMenus.push(menuMap[menu.menuId]);
            } else {
                rootMenus.push(menuMap[menu.menuId]);
            }
        });

        // displayOrder로 정렬 (재귀적으로)
        const sortByDisplayOrder = (menus: MenuItem[]) => {
            menus.sort((a, b) => a.displayOrder - b.displayOrder);
            menus.forEach(menu => {
                if (menu.subMenus && menu.subMenus.length > 0) {
                    sortByDisplayOrder(menu.subMenus);
                }
            });
        };

        sortByDisplayOrder(rootMenus);

        // console.log('구성된 CMS 메뉴 트리:', rootMenus);
        return rootMenus?.[0]?.subMenus || [];
    };

    const fetchMenus = async () => {
        try {
            // postGetMenus에서 postGetCmsMenus로 변경
            const response = await postGetCmsMenus({});
            setMenuORG(response);
            // console.log('원본 CMS 메뉴 데이터:', response);
            
            // 트리 구조 생성
            const menuTree = buildCmsMenuTreeStructure(response);
            // console.log('구성된 CMS 메뉴 트리:', menuTree);
            
            setMenus(menuTree);
        } catch (error) {
            // console.log(error);
        }
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    // 통합된 토글 함수
    const toggleSection = (section: string, setState: React.Dispatch<React.SetStateAction<{ [key: string]: boolean }>>) => {
        setState((prev) => {
            const isOpen = !prev[section];
            const newState = { ...prev, [section]: isOpen };

            // If closing the section, close all child sections
            if (!isOpen) {
                const closeChildSections = (subMenus: MenuItem[]) => {
                    subMenus.forEach((subMenu) => {
                        newState[`system-${subMenu.cmsMenuId}`] = false;
                        if (subMenu.subMenus) {
                            closeChildSections(subMenu.subMenus);
                        }
                    });
                };
                const menu = menus.find(m => `system-${m.cmsMenuId}` === section);
                if (menu && menu.subMenus) {
                    closeChildSections(menu.subMenus);
                }
            }

            return newState;
        });
    };

    // 기존 함수 호출 부분 수정
    const toggleDropdown = (section: string) => {
        toggleSection(section, setOpenSections);
    };

    const toggleDropdownSelected = (section: string) => {
        toggleSection(section, setOpenSelectedSections);
    };

    const onSubmit = handleSubmit((data) => {
        console.log('Form Submitted:', data);
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleCloseModal = () => {
        setModalOpen(false);
        setTimeout(() => {
            setFormData(defaultValue);
            setExistMenuIds([]);
            setDeletedMenuIds([]);
            reset(defaultValue);
        }, 200);
    };

    const openUserDetail = async (authId: number) => {
        try {
            const response = await postGetAuth({ authId });
            setFormData(response);
            setExistMenuIds(response.cmsAuthMenus.map(menu => menu.menuId));
            setValue('authName', response.authName);
            setValue('cmsMenuIds', response.cmsAuthMenus.map(menu => menu.menuId));

            // 선택된 권한이 1뎁스들만 열리도록 설정
            const initialOpenDepth = response.cmsAuthMenus
                .filter(menu => menu.upMenuId === null)
                .reduce((acc, menu) => {
                    return { ...acc, [`system-${menu.menuId}`]: true };
                }, {});
            setOpenSelectedSections(initialOpenDepth);

        } catch (error) {
            console.log(error);
        }
        setModalOpen(true);
    };

    const handleRegisterClick = () => {
        setFormData(defaultValue);
        reset(defaultValue);
        setEditmode(false);
        setModalOpen(true);
    };

    const handleCreateAuth = async () => {
        setIsCreateModalOpen(false);
        try {
            await postCreateAuth({
                authName: formData.authName,
                cmsMenuIds: formData.cmsAuthMenus.map(menu => menu.menuId),
            });

            setFormData(defaultValue);
            fetchAuths(currentPage);
            
            toast({ title: 'Create Success' });
        } catch (error) {
            console.log(error);
        } finally {
            setIsCreateModalOpen(false);
        }

        setModalOpen(false);
    };

    const handleUpdateAuth = async () => {
        setIsUpdateModalOpen(false);
        try {
            // 삭제할 메뉴 ID를 찾기
            const deletedMenuIds = existMenuIds.filter((id) => 
                !formData.cmsAuthMenus.some((menu) => menu.menuId === id)
            );

            // 추가할 메뉴 ID를 찾기
            const addedCmsMenuIds = formData.cmsAuthMenus.filter((menu) => 
                !existMenuIds.includes(menu.menuId)
            ).map(menu => menu.menuId); // menuId만 추출

            const reqData = {
                authId: formData.authId,
                authName: formData.authName,
                addedCmsMenuIds: addedCmsMenuIds,
                deletedCmsMenuIds: deletedMenuIds,
            };

            await postUpdateAuth(reqData);
            setModalOpen(false);
            setFormData(defaultValue);
            setDeletedMenuIds([]);
            fetchAuths(currentPage);

            toast({ title: 'Update Success' });
        } catch (error) {
            console.log(error);
        } finally {
            setIsUpdateModalOpen(false);
        }
    };

    const handleDeleteAuth = async () => {
        if (!authIdDel) return;

        setIsDeleteModalOpen(false);

        try {
            console.log(`Deleting authId: ${authIdDel}`);
            await postDeleteAuth({ authId: authIdDel });

            setFormData(defaultValue);
            fetchAuths(currentPage);
        } catch (error) {
            console.error('Error deleting auth:', error);
        }
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (currentPage === 1) {
            fetchAuths(currentPage);
        } else {
            setCurrentPage(1);
        }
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
    
    const handleMenuClick = (menu: MenuItem) => {
        console.log('메뉴 클릭:', menu.cmsMenuId);

        // 현재 메뉴의 모든 상위 메뉴를 찾는 함수
        const findAllParentMenus = (menus: MenuItem[], targetId: number): MenuItem[] => {
            const parents: MenuItem[] = [];
            
            const findParent = (menu: MenuItem) => {
                if (menu.upMenuId === null) return; // 더 이상 상위 메뉴가 없으면 종료
                const parentMenu = menus.find(m => m.cmsMenuId === menu.upMenuId);
                if (parentMenu) {
                    parents.push(parentMenu); // 상위 메뉴 추가
                    findParent(parentMenu); // 재귀 호출
                }
            };

            const targetMenu = menus.find(m => m.cmsMenuId === targetId);
            if (targetMenu) {
                findParent(targetMenu); // 선택된 메뉴에서 시작
            }
            
            return parents;
        };

        // 현재 메뉴의 모든 하위 메뉴를 찾는 함수
        const findAllChildMenus = (menu: MenuItem): MenuItem[] => {
            let items: MenuItem[] = [menu];
            if (menu.subMenus) {
                menu.subMenus.forEach((subMenu) => {
                    items = [...items, ...findAllChildMenus(subMenu)];
                });
            }
            return items;
        };

        // 선택한 메뉴의 upMenuId에 해당하는 메뉴를 찾는 함수
        const findMenuById = (menus: CMSMenuItem[], targetId: number): CMSMenuItem | undefined => {
            return menus.find(menu => menu.menuId === targetId);
        };

        setFormData((prev) => {
            const childMenus = findAllChildMenus(menu); // 하위 메뉴 찾기
            const parentMenus = findAllParentMenus(menus, menu.cmsMenuId); // 모든 상위 메뉴 찾기

            // 선택된 메뉴와 그 상위 메뉴를 포함한 모든 메뉴
            const allMenus = [
                ...childMenus.map(child => ({
                    menuId: child.cmsMenuId,
                    upMenuId: child.upMenuId,
                    menuName: child.cmsMenuNmKr,
                    menuUrl: null, // 필요에 따라 URL 추가
                    displayOrder: child.displayOrder,
                })),
                ...parentMenus.map(parent => ({
                    menuId: parent.cmsMenuId,
                    upMenuId: parent.upMenuId,
                    menuName: parent.cmsMenuNmKr,
                    menuUrl: null, // 필요에 따라 URL 추가
                    displayOrder: parent.displayOrder,
                })),
            ];

            // 선택한 메뉴의 upMenuId에 해당하는 메뉴를 찾고 추가
            const addParentMenusRecursively = (upMenuId: number | null) => {
                if (upMenuId === null) return;
                const parentMenu = findMenuById(menuORG, upMenuId);
                if (parentMenu) {
                    const convertedParentMenu: MenuItem = {
                        cmsMenuId: parentMenu.menuId,
                        cmsMenuNmKr: parentMenu.menuName,
                        upMenuId: parentMenu.upMenuId,
                        displayOrder: parentMenu.displayOrder,
                        subMenus: [], // 필요에 따라 초기화
                    };
                    allMenus.push({
                        menuId: convertedParentMenu.cmsMenuId,
                        upMenuId: convertedParentMenu.upMenuId,
                        menuName: convertedParentMenu.cmsMenuNmKr,
                        menuUrl: null, // 필요에 따라 URL 추가
                        displayOrder: convertedParentMenu.displayOrder,
                    });
                    addParentMenusRecursively(parentMenu.upMenuId); // 재귀 호출
                }
            };

            addParentMenusRecursively(menu.upMenuId);

            const newMenus = Array.from(new Set([...prev.cmsAuthMenus, ...allMenus])); // 기존 메뉴와 합치기
            console.log('선택된 메뉴:', newMenus);
            return {
                ...prev,
                cmsAuthMenus: newMenus, // 선택된 권한에 적용
            };
        });

        // 선택된 메뉴가 표시되도록 상태 업데이트
        setOpenSelectedSections((prev) => {
            if (!prev[`system-${menu.cmsMenuId}`]) {
                return {
                    ...prev,
                    [`system-${menu.cmsMenuId}`]: true, // 선택된 메뉴의 섹션 열기
                };
            }
            return prev;
        });
    };

    const handleSelectedMenuClick = (menu: MenuItem) => {
        console.log('선택된 메뉴 클릭 해제:', menu.cmsMenuId);

        // 현재 메뉴의 모든 하위 메뉴 ID를 찾는 함수
        const findAllChildMenus = (menu: MenuItem): MenuItem[] => {
            let items: MenuItem[] = [menu];
            if (menu.subMenus) {
                menu.subMenus.forEach((subMenu) => {
                    items = [...items, ...findAllChildMenus(subMenu)];
                });
            }
            return items;
        };

        setFormData((prev) => {
            const menusToRemove = findAllChildMenus(menu); // 선택된 메뉴와 하위 메뉴 찾기
            const newMenus = prev.cmsAuthMenus.filter((m) => 
                !menusToRemove.some((remove) => remove.cmsMenuId === m.menuId) // menuId로 비교하여 제거
            );

            // 디버깅을 위한 로그 추가
            console.log('제거할 메뉴:', menusToRemove);
            console.log('남은 메뉴 IDs:', newMenus);

            return {
                ...prev,
                cmsAuthMenus: newMenus, // 선택된 권한에서 제거
            };
        });

        // 하위 메뉴의 토글 상태를 유지
        setOpenSelectedSections((prev) => {
            if (!prev[`system-${menu.cmsMenuId}`]) {
                return {
                    ...prev,
                    [`system-${menu.cmsMenuId}`]: true, // 선택된 메뉴의 섹션 열기
                };
            }
            return prev;
        });
    };

    // 재귀적으로 모든 depth에 있는 메뉴 ID를 찾아 초기 상태를 설정하는 함수
    const collectAllMenuIds = (menus: MenuItem[]): string[] => {
        let ids: string[] = [];
        menus.forEach(menu => {
            ids.push(`system-${menu.cmsMenuId}`);
            if (menu.subMenus && menu.subMenus.length > 0) {
                ids = [...ids, ...collectAllMenuIds(menu.subMenus)];
            }
        });
        return ids;
    };

    // 초기 토글 상태 설정 부분 수정
    useEffect(() => {
        // 모든 depth의 메뉴에 대해 초기 상태 설정
        const initialOpenSections: { [key: string]: boolean } = {};
        const allMenuIds = collectAllMenuIds(menus);
        
        allMenuIds.forEach(id => {
            initialOpenSections[id] = openSections[id] || false; // 기존 상태 유지
        });
        
        setOpenSections(initialOpenSections);
        setOpenSelectedSections(initialOpenSections);
    }, [menus]);

    // 선택된 권한이 변경될 때마다 해당 섹션들을 자동으로 열어두기
    useEffect(() => {
        const selectedSections: { [key: string]: boolean } = {};
        menus.forEach((menu) => {
            if (
                menu.subMenus &&
                menu.subMenus.some((subMenu) => formData.cmsAuthMenus.some(m => m.menuId === subMenu.cmsMenuId) || subMenu.subMenus?.some((deepSubMenu) => formData.cmsAuthMenus.some(m => m.menuId === deepSubMenu.cmsMenuId)))
            ) {
                selectedSections[`system-${menu.cmsMenuId}`] = true;
            }
        });
        setOpenSelectedSections((prev) => ({ ...prev, ...selectedSections }));
    }, [formData.cmsAuthMenus, menus]);

    // 렌더링 함수 수정 - 각 depth별 독립적 토글 기능
    const renderSubMenu = (subMenus: MenuItem[], section: string) => {
        return (
            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                {subMenus.map((subMenu) => (
                    <li
                        key={`menu-${subMenu.cmsMenuId}`}
                        className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                    >
                        <div className="flex items-center">
                            {/* 하위 메뉴가 있는 경우 토글 버튼 표시 */}
                            {subMenu.subMenus && subMenu.subMenus.length > 0 && (
                                <span
                                    className="mr-2 inline-block h-4 w-4 cursor-pointer rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleDropdown(`system-${subMenu.cmsMenuId}`);
                                    }}
                                >
                                    {openSections[`system-${subMenu.cmsMenuId}`] ? '-' : '+'}
                                </span>
                            )}
                            <span
                                className={`cursor-pointer hover:text-blue-500 ${formData.cmsAuthMenus.some(m => m.menuId === subMenu.cmsMenuId) ? 'text-gray-400' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (!formData.cmsAuthMenus.some(m => m.menuId === subMenu.cmsMenuId)) {
                                        handleMenuClick(subMenu);
                                    }
                                }}
                            >
                                {subMenu.cmsMenuNmKr}
                            </span>
                        </div>
                        {/* 현재 메뉴의 토글 상태에 따라 하위 메뉴 표시 여부 결정 */}
                        {openSections[`system-${subMenu.cmsMenuId}`] && subMenu.subMenus && subMenu.subMenus.length > 0 && (
                            renderSubMenu(subMenu.subMenus, `system-${subMenu.cmsMenuId}`)
                        )}
                    </li>
                ))}
            </ul>
        );
    };

    // 선택된 메뉴 렌더링 함수 수정
    const renderSubMenuSelected = (subMenus: MenuItem[], section: string) => {
        return (
            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                {subMenus
                    .filter((subMenu) => formData.cmsAuthMenus.some(m => m.menuId === subMenu.cmsMenuId))
                    .map((subMenu) => (
                        <li
                            key={`menu-selected-${subMenu.cmsMenuId}`}
                            className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                        >
                            <div className="flex items-center">
                                {/* 하위 메뉴가 있고 해당 하위 메뉴 중 선택된 것이 있는 경우 토글 버튼 표시 */}
                                {subMenu.subMenus && subMenu.subMenus.some(m => formData.cmsAuthMenus.some(m2 => m2.menuId === m.cmsMenuId)) && (
                                    <span
                                        className="mr-2 inline-block h-4 w-4 cursor-pointer rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleDropdownSelected(`system-${subMenu.cmsMenuId}`);
                                        }}
                                    >
                                        {openSelectedSections[`system-${subMenu.cmsMenuId}`] ? '-' : '+'}
                                    </span>
                                )}
                                <span
                                    className="cursor-pointer hover:text-red-500"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelectedMenuClick(subMenu);
                                    }}
                                >
                                    {subMenu.cmsMenuNmKr}
                                </span>
                            </div>
                            {/* 현재 메뉴의 토글 상태에 따라 하위 메뉴 표시 여부 결정 */}
                            {openSelectedSections[`system-${subMenu.cmsMenuId}`] && subMenu.subMenus && renderSubMenuSelected(subMenu.subMenus, `system-${subMenu.cmsMenuId}`)}
                        </li>
                    ))}
            </ul>
        );
    };

    useEffect(() => {
        fetchAuths(currentPage);
    }, [currentPage]);

    useEffect(() => {
        fetchMenus();
    }, []);

    useEffect(() => {
        if (resetfilters) {
            fetchAuths(currentPage);
            setResetfilters(false);
        }
    }, [resetfilters]);

    const columns = [
        {
            accessor: 'authName',
            title: '권한명',
            width: 350,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.authName}
                </div>
            ),
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'updatedDate',
            title: '수정일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'delete',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: AuthInfo) => (
                <div className="flex items-center justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setAuthIdDel(record.authId);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="수정" onClick={() => {
                        setExistMenuIds([]);
                        openUserDetail(record.authId);
                        setEditmode(true);
                    }} />
                </div>
            ),
        },
    ] as DataTableColumn<AuthInfo>[];

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                    <TextFilter label="권한명" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="권한명 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={currentPage} pageSize={pageSize} onPageChange={setCurrentPage} />

                <Transition appear show={modalOpen} as={Fragment}>
                    <Dialog as="div" open={modalOpen} onClose={handleCloseModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <>
                                            <ModalCloseButton handleCloseModal={handleCloseModal} />

                                            {editmode ? <ModalTitle title="권한 관리 수정" /> : <ModalTitle title="권한 관리 등록" />}
                                            
                                            <div className="">
                                                <form onSubmit={onSubmit}>
                                                    <FormField.Input
                                                        label="권한 명"
                                                        id="authName"
                                                        value={formData.authName}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('authName', e.target.value);
                                                        }}
                                                        error={errors.authName?.message}
                                                        required
                                                        maxLength={100}
                                                    />
                                                    <div className="flex justify-center space-x-4">
                                                        <div className="w-2/3 border border-gray-300">
                                                            <div className="border-b border-gray-300 bg-gray-200 py-2 text-center text-lg font-bold">권한 선택</div>
                                                            <div className="p-2 text-sm text-red-500">*권한항목을 클릭하면 선택된 권한으로 이동합니다.</div>
                                                            <div className="bg-gray-50 p-4 text-sm">
                                                                <ul className="list-none">
                                                                    {menus.map((menu) => (
                                                                        <li key={menu.cmsMenuId} className="mb-1">
                                                                            <div className="flex items-center">
                                                                                {menu.subMenus && menu.subMenus.length > 0 && (
                                                                                    <span
                                                                                        className="mr-2 inline-block h-4 w-4 cursor-pointer rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold"
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            toggleDropdown(`system-${menu.cmsMenuId}`);
                                                                                        }}
                                                                                    >
                                                                                        {openSections[`system-${menu.cmsMenuId}`] ? '-' : '+'}
                                                                                    </span>
                                                                                )}
                                                                                <span className="mb-2 inline-block">
                                                                                    <span
                                                                                        className={`cursor-pointer ${formData.cmsAuthMenus.some(m => m.menuId === menu.cmsMenuId) ? 'text-gray-400' : ''}`}
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            handleMenuClick(menu);
                                                                                        }}
                                                                                    >
                                                                                        {menu.cmsMenuNmKr}
                                                                                    </span>
                                                                                </span>
                                                                            </div>
                                                                            {openSections[`system-${menu.cmsMenuId}`] && menu.subMenus && menu.subMenus.length > 0 && (
                                                                                <ul>
                                                                                    <li className="mb-2 pl-2">
                                                                                        {renderSubMenu(menu.subMenus, `system-${menu.cmsMenuId}`)}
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
                                                                            <div className="flex items-center">
                                                                                {menu.subMenus && menu.subMenus.length > 0 && (
                                                                                    <span
                                                                                        className="mr-2 inline-block h-4 w-4 cursor-pointer rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold"
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            toggleDropdownSelected(`system-${menu.cmsMenuId}`);
                                                                                        }}
                                                                                    >
                                                                                        {openSelectedSections[`system-${menu.cmsMenuId}`] ? '-' : '+'}
                                                                                    </span>
                                                                                )}
                                                                                <span className="mb-2 inline-block">
                                                                                    <span
                                                                                        className={`cursor-pointer ${formData.cmsAuthMenus.some(m => m.menuId === menu.cmsMenuId) ? 'text-gray-400' : ''}`}
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            handleSelectedMenuClick(menu);
                                                                                        }}
                                                                                    >
                                                                                        {menu.cmsMenuNmKr}
                                                                                    </span>
                                                                                </span>
                                                                            </div>
                                                                            {openSelectedSections[`system-${menu.cmsMenuId}`] && menu.subMenus && menu.subMenus.length > 0 && (
                                                                                <ul>
                                                                                    <li className="mb-2 pl-2">
                                                                                        {renderSubMenuSelected(menu.subMenus, `system-${menu.cmsMenuId}`)}
                                                                                    </li>
                                                                                </ul>
                                                                            )}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mt-4 flex justify-end gap-2">
                                                        <ListFormButton type="button" onClick={() => setModalOpen(false)} />
                                                        {editmode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" onClick={() => console.log('Button Clicked')} />}
                                                    </div>
                                                </form>
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateAuth} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateAuth} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteAuth} type="delete" />

            </>
        </div>
    );
};

export default PermissionsManagerListTable;
