'use client';

import {
    CreateFormButton,
    DeleteFormButton,
    ListFormButton,
    StatisticsTableButton,
    UpdateFormButton
} from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import LoadingDialog from '@/components/common/form/Loading';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/portals';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';

import MenuList from './menuList';

interface CMS_Menu {
    upMenuId: number | null;
    upMenuName: string | null;
    menuId: number;
    menuName: string;
    displayOrder: number;
    activeFlag: string;
    accessAuthedFlag: string;
    menuUrl: string | null;
    hasContentFlag: string;
    // content: string | null;

    subMenus: CMS_Menu[];
}

interface User_Menu {
    upMenuId: number | null;
    upMenuName: string | null;
    menuId: number;
    menuName: string;
    activeFlag: string;
    displayOrder: number;
    accessAuthedFlag: string;
    hasContentFlag: string;
    // content: string | null;

    subMenus: User_Menu[];
}

// 통합된 타입을 정의합니다
type Menu = CMS_Menu | User_Menu;

const defaultCreateFormData = {
    menuNameKr: '',
    activeFlag: 'Y',
    upMenuId: 0,
    upMenuName: '',
    accessAuthedFlag: 'Y',
    menuUrl: '' as null | string,
    hasContentFlag: 'N',
    content: '' as null | string,
};

type ActiveFlagType = 'Y' | 'N';

export default function TreeMenu() {
    const { postGetCmsMenusAuth, postGetUserMenusAuth, postCreateMenuAuth, postUpdateMenuAuth, postUpdateMenuDisplayOrderAuth, postGetMenuContent, postDeleteMenuAuth, postGetFamilySites } =
        useApiPortals();

    const [cmsMenuDataOriginal, setCmsMenuDataOriginal] = useState<CMS_Menu[]>([]);
    const [userMenuDataOriginal, setUserMenuDataOriginal] = useState<User_Menu[]>([]);
    const [familyMenuDataOriginal, setFamilyMenuDataOriginal] = useState<CMS_Menu[]>([]);
    const [cmsMenuData, setCmsMenuData] = useState<CMS_Menu[]>([]);
    const [userMenuData, setUserMenuData] = useState<User_Menu[]>([]);
    const [cmsMenuTreeData, setCmsMenuTreeData] = useState<CMS_Menu[]>([]);
    const [userMenuTreeData, setUserMenuTreeData] = useState<User_Menu[]>([]);
    const [familyMenuData, setFamilyMenuData] = useState<CMS_Menu[]>([]);
    const [familyTreeData, setFamilyTreeData] = useState<CMS_Menu[]>([]);

    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);
    const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null);

    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [createFormData, setCreateFormData] = useState(defaultCreateFormData);

    // 각 필드별 상태 추가
    const [upMenuId, setUpMenuId] = useState<string>('');
    const [upMenuName, setUpMenuName] = useState<string>('');
    const [menuId, setMenuId] = useState<string>('');
    const [menuName, setMenuName] = useState('');
    const [displayOrder, setDisplayOrder] = useState<string>('');
    const [activeExp, setActiveExp] = useState<string>('');
    const [activeFlag, setActiveFlag] = useState<ActiveFlagType>('Y');
    const [accessAuthedFlag, setAccessAuthedFlag] = useState<ActiveFlagType>('Y');
    const [menuUrl, setMenuUrl] = useState<string>('');
    const [hasContentFlag, setHasContentFlag] = useState<ActiveFlagType>('N');
    const [content, setContent] = useState<string>('');

    // 확인 모달 상태
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // 모든 메뉴 여닫기 상태
    const [isAllOpen, setIsAllOpen] = useState(false);

    // const toggleDropdown = useCallback(
    //     (section: number, targetState?: boolean) => {
    //         setOpenSections((prev) => {
    //             // 현재 섹션의 상태를 결정 (targetState가 제공되면 사용, 아니면 토글)
    //             const newState = targetState !== undefined ? targetState : !prev[section];

    //             // 기본 업데이트는 현재 섹션의 상태만 변경
    //             const updatedState = { ...prev, [section]: newState };

    //             // 만약 섹션을 닫는 경우(false), 모든 하위 메뉴도 닫아야 함
    //             if (newState === false) {
    //                 // CMS 메뉴에서 하위 메뉴 찾기 및 닫기
    //                 const findAndCloseChildren = (menuId: number, menus: CMS_Menu[] | User_Menu[]) => {
    //                     menus.forEach((menu) => {
    //                         if (menu.upMenuId === menuId) {
    //                             // 직접적인 자식 메뉴 닫기
    //                             updatedState[menu.menuId] = false;
    //                             // 해당 자식의 자식들도 재귀적으로 닫기
    //                             findAndCloseChildren(menu.menuId, menus);
    //                         }
    //                     });
    //                 };

    //                 // CMS와 User 메뉴 모두에서 하위 메뉴 찾아 닫기
    //                 findAndCloseChildren(section, cmsMenuData);
    //                 findAndCloseChildren(section, userMenuData);
    //             }

    //             return updatedState;
    //         });
    //     },
    //     [cmsMenuData, userMenuData]
    // );

    const toggleAll = () => {
        setIsAllOpen((prev) => !prev);
    };

    // CMS 메뉴 계층 구조 생성 함수
    const buildCmsMenuTreeStructure = (menus: CMS_Menu[]): CMS_Menu[] => {
        const menuMap: Record<number, CMS_Menu> = {};
        const rootMenus: CMS_Menu[] = [];

        // 모든 메뉴를 map에 저장
        menus.forEach((menu) => {
            menuMap[menu.menuId] = { ...menu, subMenus: [] };
        });

        // 각 메뉴를 순회하며 부모 메뉴에 subMenus로 추가
        menus.forEach((menu) => {
            if (menu.upMenuId !== null && menuMap[menu.upMenuId]) {
                menuMap[menu.upMenuId].subMenus.push(menuMap[menu.menuId]);
            } else {
                rootMenus.push(menuMap[menu.menuId]);
            }
        });

        // displayOrder로 정렬 (재귀적으로)
        const sortByDisplayOrder = (menus: CMS_Menu[]) => {
            menus.sort((a, b) => a.displayOrder - b.displayOrder);
            menus.forEach((menu) => {
                if (menu.subMenus && menu.subMenus.length > 0) {
                    sortByDisplayOrder(menu.subMenus);
                }
            });
        };

        sortByDisplayOrder(rootMenus);
        return rootMenus;
    };

    // User 메뉴 계층 구조 생성 함수
    const buildUserMenuTreeStructure = (menus: User_Menu[]): User_Menu[] => {
        const menuMap: Record<number, User_Menu> = {};
        const rootMenus: User_Menu[] = [];

        // 모든 메뉴를 map에 저장
        menus.forEach((menu) => {
            menuMap[menu.menuId] = { ...menu, subMenus: [] };
        });

        // 각 메뉴를 순회하며 부모 메뉴에 subMenus로 추가
        menus.forEach((menu) => {
            if (menu.upMenuId !== null && menuMap[menu.upMenuId]) {
                menuMap[menu.upMenuId].subMenus.push(menuMap[menu.menuId]);
            } else {
                rootMenus.push(menuMap[menu.menuId]);
            }
        });

        // displayOrder로 정렬 (재귀적으로)
        const sortByDisplayOrder = (menus: User_Menu[]) => {
            menus.sort((a, b) => a.displayOrder - b.displayOrder);
            menus.forEach((menu) => {
                if (menu.subMenus && menu.subMenus.length > 0) {
                    sortByDisplayOrder(menu.subMenus);
                }
            });
        };

        sortByDisplayOrder(rootMenus);
        return rootMenus;
    };

    const fetchMenuData = async () => {
        try {
            // CMS 메뉴 데이터 가져오기
            const cmsResponse = await postGetCmsMenusAuth({});

            setCmsMenuData(cmsResponse);
            const cmsTreeStructure = buildCmsMenuTreeStructure(cmsResponse);
            // console.log(cmsTreeStructure);
            setCmsMenuTreeData(cmsTreeStructure);

            const familyResponse = await postGetFamilySites({});
            setFamilyMenuData(familyResponse);
            const familyTreeStructure = buildCmsMenuTreeStructure(familyResponse);
            setFamilyTreeData(familyTreeStructure);

            // User 메뉴 데이터 가져오기
            const userResponse = await postGetUserMenusAuth({});

            setUserMenuData(userResponse);
            const userTreeStructure = buildUserMenuTreeStructure(userResponse);
            setUserMenuTreeData(userTreeStructure);

            setCmsMenuDataOriginal(cmsResponse);
            setUserMenuDataOriginal(userResponse);
            setFamilyMenuDataOriginal(familyResponse);

            // 최초 로드 시에만 모든 메뉴를 닫힌 상태로 초기화
            if (Object.keys(openSections).length === 0) {
                const initialOpenSections: Record<number, boolean> = {};
                [...cmsResponse, ...userResponse].forEach((menu) => {
                    initialOpenSections[menu.menuId] = false;
                });
                setOpenSections(initialOpenSections);
            }
        } catch (error) {
            console.log('Error fetching menu data:', error);
        }
    };

    useEffect(() => {
        fetchMenuData();
    }, []);

    const getMenuContent = async (menuId: number) => {
        const request = {
            menuId: menuId,
        };

        try {
            const response = await postGetMenuContent(request);
            setContent(response.content);
            return response;
        } catch (error) {
            console.log('Error fetching menu content:', error);
            return null;
        }
    };

    // 메뉴 선택 시 필드값 설정
    const handleSelectMenu = async (menu: Menu) => {
        setHasContentFlag('N');
        setSelectedMenu(menu);
        // 클릭 시 이전 content를 초기화
        setContent(''); // 이전 content를 초기화합니다.

        try {
            const response = await getMenuContent(menu.menuId);
            // 데이터가 로드된 후에 content를 설정합니다.
            if (response && response.content) {
                setContent(response.content); // 새로운 content를 설정합니다.
            }
        } catch (error) {
            console.log('Error fetching menu content:', error);
        }

        setUpMenuId(menu.upMenuId?.toString() || '');
        setUpMenuName(menu.upMenuName || '');
        setMenuId(menu.menuId.toString());
        setMenuName(menu.menuName);
        setDisplayOrder(menu.displayOrder.toString());
        setActiveFlag(menu.activeFlag as ActiveFlagType);
        setAccessAuthedFlag(menu.accessAuthedFlag as ActiveFlagType);
        setHasContentFlag(menu.hasContentFlag as ActiveFlagType);

        setMenuUrl(menu?.menuUrl ? menu.menuUrl : null);

        setCreateFormData({ ...createFormData, upMenuId: menu.menuId.toString(), upMenuName: menu.menuName });
    };

    const handleCreateMenu = async () => {
        setIsCreateModalOpen(false);

        if (!selectedMenu) return;

        setIsLoading(true);

        const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? (window as any).DEXT5.getBodyValue('content') : '';
        createFormData.content = editorContent;

        try {
            const request = {
                upMenuId: createFormData.upMenuId,
                menuNameKr: createFormData.menuNameKr,
                activeFlag: createFormData.activeFlag,
                accessAuthedFlag: createFormData.accessAuthedFlag,
                menuUrl: createFormData.menuUrl || null,
                // hasContentFlag: createFormData.hasContentFlag,
                content: createFormData.hasContentFlag === 'Y' ? createFormData.content || null : null,
                tbExpCmtRef: activeExp,
            };

            const response = await postCreateMenuAuth(request);
            console.log('Create response:', response);
            fetchMenuData();
        } catch (error) {
            console.log('Error:', error);
        } finally {
            setIsLoading(false);
            resetData();
        }
    };

    const handleUpdateMenu = async () => {
        setIsUpdateModalOpen(false);

        if (!selectedMenu) return;

        setIsLoading(true);

        const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? (window as any).DEXT5.getBodyValue('content') : '';
        setContent(editorContent);

        try {
            const payload = {
                menuId: parseInt(menuId),
                menuNameKr: menuName,
                activeFlag: activeFlag,
                accessAuthedFlag: accessAuthedFlag,
                menuUrl: menuUrl,
                content: hasContentFlag === 'Y' ? editorContent : null,
                tbExpCmtRef: activeExp,
            };

            const response = await postUpdateMenuAuth(payload);
            console.log('Update response:', response);

            // 메뉴 데이터 새로고침
            await fetchMenuData();

            // 업데이트된 메뉴 정보로 handleSelectMenu 호출
            const updatedMenu = {
                ...selectedMenu,
                menuName: menuName,
                activeFlag: activeFlag,
                accessAuthedFlag: accessAuthedFlag,
                menuUrl: menuUrl,
                hasContentFlag: hasContentFlag,
                content: hasContentFlag === 'Y' ? editorContent : null,
            };
            handleSelectMenu(updatedMenu);
        } catch (error) {
            console.log('Error:', error);
        } finally {
            setIsLoading(false);
            resetData();
        }
    };

    const handleDeleteMenu = async () => {
        setIsDeleteModalOpen(false);

        if (!selectedMenu) return;

        setIsLoading(true);

        try {
            const payload = {
                menuId: selectedMenu.menuId,
            };

            // API가 존재한다고 가정
            const response = await postDeleteMenuAuth(payload);
            console.log('Delete payload:', payload);
            fetchMenuData();
        } catch (error) {
            console.log('Error:', error);
        } finally {
            setIsLoading(false);
            resetData();
        }
        setSelectedMenu(null);
    };

    const resetData = () => {
        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsRegisterModalOpen(false);
        setCreateFormData({ ...defaultCreateFormData, upMenuId: selectedMenu?.menuId.toString() || createFormData.upMenuId });
    };

    // displayOrder 변경 처리
    const handleUpdateDisplayOrder = async (menuItem: any, direction: 'up' | 'down') => {
        // CMS 메뉴에서 찾기
        const targetCMS = cmsMenuData.find((m) => m.menuId === menuItem.id);

        // User 메뉴에서 찾기
        const targetUser = userMenuData.find((m) => m.menuId === menuItem.id);

        // Family 메뉴에서 찾기
        const targetFamily = familyMenuData.find((m) => m.menuId == menuItem.id);

        // CMS 메뉴 또는 User 메뉴 중 하나라도 찾으면 실행
        const menu = targetCMS || targetUser || targetFamily;
        if (!menu) return;

        try {
            // `cmsMenuData` 또는 `userMenuData`에서 같은 부모를 가진 형제 메뉴 찾기
            let siblings = targetCMS
                ? cmsMenuData.filter((m) => m.upMenuId === menu.upMenuId)
                : targetFamily
                ? familyMenuData.filter((m) => m.upMenuId === menu.upMenuId)
                : userMenuData.filter((m) => m.upMenuId === menu.upMenuId);

            if (siblings.length <= 1) {
                return;
            }

            // `displayOrder` 정렬 후 다시 확인
            siblings.sort((a, b) => a.displayOrder - b.displayOrder);

            // 현재 메뉴의 인덱스 찾기
            const currentIndex = siblings.findIndex((m) => m.menuId === menu.menuId);
            if (currentIndex === -1) {
                return;
            }

            // 이동할 방향에 따라 대상 메뉴 선택
            const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
            if (targetIndex < 0 || targetIndex >= siblings.length) {
                return;
            }

            const targetMenu = siblings[targetIndex];

            // 요청 데이터 생성
            const request = [
                { menuId: menu.menuId, displayOrder: targetMenu.displayOrder },
                { menuId: targetMenu.menuId, displayOrder: menu.displayOrder },
            ];

            // API 호출 - 메뉴 순서 업데이트
            await postUpdateMenuDisplayOrderAuth(request);

            // 데이터 새로고침
            await fetchMenuData();
        } catch (error) {
            console.log('Error updating display order:', error);
        }
    };

    const menuItemMapper = (_item: Menu) => {
        return {
            id: _item.menuId,
            upMenuId: _item.upMenuId,
            name: _item.menuName,
            child: _item.subMenus.map(menuItemMapper) || [],
        };
    };

    const userMapper = (menu: User_Menu): any => ({
        id: menu.menuId,
        upMenuId: menu.upMenuId,
        name: menu.menuName,
        child: (menu.subMenus || []).map(userMapper), // 하위 메뉴 재귀 변환
    });

    // 목록 클릭 시, 오른쪽에 데이터 띄우는 함수
    const handleOnclick = (_item: any) => {
        // CMS 메뉴에서 찾기
        const targetCMS = cmsMenuData.find((menu) => menu.menuId === _item.id);

        // User 메뉴에서 찾기
        const targetUser = userMenuData.find((menu) => menu.menuId === _item.id);

        // Family 메뉴에서 찾기
        const targetFamily = familyMenuData.find((menu) => menu.menuId === _item.id);

        // CMS 메뉴 또는 User 메뉴 중 하나라도 찾으면 handleSelectMenu 실행
        const targetMenu = targetCMS || targetUser || targetFamily;

        if (targetMenu) {
            handleSelectMenu(targetMenu);
            setSelectedMenuId(_item.id);
        } else {
            console.log(`메뉴를 찾을 수 없음 (ID: ${_item.id})`);
        }
    };

    const renderCmsMenu = () => {
        const mappedMenuData = cmsMenuTreeData.map(menuItemMapper);

        return (
            <div className="">
                {mappedMenuData.map((item) => (
                    <MenuList
                        key={item.id}
                        item={item}
                        menuData={mappedMenuData}
                        isLineTitle={false}
                        isMainListBackground={true}
                        isUpDownButton={true}
                        handleOnclick={handleOnclick}
                        handleUpdateDisplayOrder={handleUpdateDisplayOrder}
                        isAllOpen={isAllOpen}
                        selectedMenuId={selectedMenuId}
                        verticalViews={[]}
                        isLastChild={false}
                    />
                ))}
            </div>
        );
    };

    // CMS 메뉴 렌더링
    // const renderCmsMenu = (menus: CMS_Menu[]) =>
    //     menus.map((menu) => (
    //         <li key={menu.menuId} className="">
    //             <div
    //                 className={`flex cursor-pointer items-center rounded py-2 hover:bg-gray-200
    //     ${menu.upMenuId === null ? 'rounded-none bg-[#EEF2F7] px-2 text-[#171A1C]' : ''}`}
    //                 onClick={(e) => {
    //                     e.stopPropagation();
    //                     handleSelectMenu(menu);
    //                 }}
    //             >
    //                 {/* 메뉴구조 펼치기 버튼 */}
    //                 {menu.subMenus && menu.subMenus.length > 0 && (
    //                     <div className="flex flex-row items-center justify-center ">
    //                         <hr className={`${menu.upMenuId !== null ? 'mr-2 flex w-3 justify-start bg-[#EEF2F7]' : ''} `} />
    //                         <span
    //                             className="mr-2 items-center justify-center rounded-[2px]"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 handleToggleDropDown(menu);
    //                             }}
    //                         >
    //                             {openSections[menu.menuId] ? <IconMinusMenu /> : <IconPlusMenu />}
    //                         </span>
    //                     </div>
    //                 )}

    //                 {/* 순서 변경 버튼 표시 조건 수정 */}
    //                 {cmsMenuData.filter((m) => m.upMenuId === menu.upMenuId).length > 1 && (
    //                     <div className="mr-1 flex items-center justify-center">
    //                         <button
    //                             className="text-gray-500 hover:text-gray-700"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 // 추가 검사 - 첫 번째 항목이 아닌 경우만 위로 이동 가능
    //                                 const siblings = cmsMenuData.filter((m) => m.upMenuId === menu.upMenuId);
    //                                 siblings.sort((a, b) => a.displayOrder - b.displayOrder);
    //                                 const isFirst = siblings[0].menuId === menu.menuId;
    //                                 if (!isFirst) {
    //                                     handleUpdateDisplayOrder(menu, 'up');
    //                                 } else {
    //                                     console.log('이미 첫 번째 항목입니다.');
    //                                 }
    //                             }}
    //                         >
    //                             <IconUpMenu />
    //                         </button>
    //                         <button
    //                             className="px-1 text-gray-500 hover:text-gray-700"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 // 추가 검사 - 마지막 항목이 아닌 경우만 아래로 이동 가능
    //                                 const siblings = cmsMenuData.filter((m) => m.upMenuId === menu.upMenuId);
    //                                 siblings.sort((a, b) => a.displayOrder - b.displayOrder);
    //                                 const isLast = siblings[siblings.length - 1].menuId === menu.menuId;
    //                                 if (!isLast) {
    //                                     handleUpdateDisplayOrder(menu, 'down');
    //                                 } else {
    //                                     console.log('이미 마지막 항목입니다.');
    //                                 }
    //                             }}
    //                         >
    //                             <IconDownMenu className="" />
    //                         </button>
    //                     </div>
    //                 )}

    //                 <span className={menu.activeFlag === 'N' ? 'text-gray-400' : ''}>{menu.menuName}</span>
    //             </div>
    //             {openSections[menu.menuId] && menu.subMenus && menu.subMenus.length > 0 && (
    //                 <ul className={`border-l border-dotted border-gray-400 ${menu.upMenuId === null ? 'ml-4' : 'ml-7'}`}>{renderCmsMenu(menu.subMenus)}</ul>
    //             )}
    //         </li>
    //     ));

    // User 메뉴 렌더링

    const renderUserMenu = () => {
        const mappedMenuData = userMenuTreeData.map(userMapper);

        return (
            <>
                {mappedMenuData.map((item) => (
                    <MenuList
                        key={item.id}
                        item={item}
                        menuData={mappedMenuData}
                        isLineTitle={false}
                        isMainListBackground={true}
                        isUpDownButton={true}
                        handleOnclick={handleOnclick}
                        handleUpdateDisplayOrder={handleUpdateDisplayOrder}
                        isAllOpen={isAllOpen}
                        selectedMenuId={selectedMenuId}
                        verticalViews={[]}
                        isLastChild={false}
                    />
                ))}
            </>
        );
    };

    const renderFamilyMenu = () => {
        const mappedMenuData = familyTreeData.map(menuItemMapper);
        return (
            <>
                {mappedMenuData.map((item) => (
                    <MenuList
                        key={item.id}
                        item={item}
                        menuData={mappedMenuData}
                        isLineTitle={false}
                        isMainListBackground={true}
                        isUpDownButton={true}
                        handleOnclick={handleOnclick}
                        handleUpdateDisplayOrder={handleUpdateDisplayOrder}
                        isAllOpen={isAllOpen}
                        selectedMenuId={selectedMenuId}
                        verticalViews={[]}
                        isLastChild={false}
                    />
                ))}
            </>
        );
    };

    // const renderUserMenuOld = (menus: User_Menu[]) =>
    //     menus.map((menu) => (
    //         <li key={menu.menuId} className="">
    //             <div
    //                 className="flex cursor-pointer items-center rounded p-1 hover:bg-gray-200"
    //                 onClick={(e) => {
    //                     e.stopPropagation();
    //                     handleSelectMenu(menu);
    //                 }}
    //             >
    //                 {/* 순서 변경 버튼 표시 조건 수정 */}
    //                 {userMenuData.filter((m) => m.upMenuId === menu.upMenuId).length > 1 && (
    //                     <div className="mr-2 flex">
    //                         <button
    //                             className="text-gray-500 hover:text-gray-700"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 // 추가 검사 - 첫 번째 항목이 아닌 경우만 위로 이동 가능
    //                                 const siblings = userMenuData.filter((m) => m.upMenuId === menu.upMenuId);
    //                                 siblings.sort((a, b) => a.displayOrder - b.displayOrder);
    //                                 const isFirst = siblings[0].menuId === menu.menuId;
    //                                 if (!isFirst) {
    //                                     handleUpdateDisplayOrder(menu, 'up');
    //                                 } else {
    //                                     console.log('이미 첫 번째 항목입니다.');
    //                                 }
    //                             }}
    //                         >
    //                             ↑
    //                         </button>
    //                         <button
    //                             className="px-1 text-gray-500 hover:text-gray-700"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 // 추가 검사 - 마지막 항목이 아닌 경우만 아래로 이동 가능
    //                                 const siblings = userMenuData.filter((m) => m.upMenuId === menu.upMenuId);
    //                                 siblings.sort((a, b) => a.displayOrder - b.displayOrder);
    //                                 const isLast = siblings[siblings.length - 1].menuId === menu.menuId;
    //                                 if (!isLast) {
    //                                     handleUpdateDisplayOrder(menu, 'down');
    //                                 } else {
    //                                     console.log('이미 마지막 항목입니다.');
    //                                 }
    //                             }}
    //                         >
    //                             ↓
    //                         </button>
    //                     </div>
    //                 )}
    //                 {menu.subMenus && menu.subMenus.length > 0 && (
    //                     <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">{openSections[menu.menuId] ? '-' : '+'}</span>
    //                 )}
    //                 <span className={menu.activeFlag === 'N' ? 'text-gray-400' : ''}>{menu.menuName}</span>
    //             </div>
    //             {openSections[menu.menuId] && menu.subMenus && menu.subMenus.length > 0 && <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">{renderUserMenu(menu.subMenus)}</ul>}
    //         </li>
    //     ));

    const handleCloseRegisterModal = async () => {
        setIsRegisterModalOpen(false);
        setCreateFormData({
            ...createFormData,
            menuNameKr: '',
            activeFlag: 'Y',
            accessAuthedFlag: 'N',
            menuUrl: '',
            hasContentFlag: 'N',
            content: '',
        });
    };

    return (
        <div className="panel mt-0">
            <>
                <div className="flex h-[calc(100vh-160px)]">
                    <div className="flex h-full w-[440px] flex-col overflow-y-auto border-r border-gray-300 pr-6">
                        <div className="flex items-center justify-end pb-4 ">
                            <StatisticsTableButton text="전체" onClick={toggleAll} show={isAllOpen} />
                        </div>

                        <div className="flex h-full flex-col gap-2 overflow-y-auto">
                            {/* CMS 메뉴 */}
                            {/* <ul className="max-h-full list-none overflow-hidden text-sm">{renderCmsMenu(cmsMenuTreeData)}</ul> */}
                            <ul className="list-none  text-sm">{renderCmsMenu()}</ul>

                            {/* <h2 className="mb-2 mt-4 font-bold">사용자 메뉴</h2> */}
                            {/* <ul className="max-h-full list-none overflow-hidden text-sm">{renderUserMenu(userMenuTreeData)}</ul> */}
                            <ul className="list-none  text-sm">{renderUserMenu()}</ul>

                            <ul className="list-none text-sm">{renderFamilyMenu()}</ul>
                        </div>
                    </div>

                    <div className="max-h-full flex-1 overflow-y-auto pl-6">
                        {selectedMenu ? (
                            <div className="flex-1">
                                <RegisterButton
                                    text="하위 메뉴 등록"
                                    onClick={() => {
                                        setIsRegisterModalOpen(true);
                                    }}
                                    className="mb-4 flex items-center justify-end"
                                    disabled={selectedMenu.hasContentFlag === 'Y'}
                                />

                                <div className="border border-gray-300 p-4">
                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="상위메뉴ID" name="upMenuId" value={upMenuId} onChange={(e) => setUpMenuId(e.target.value)} count={false} readOnly={true} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="상위메뉴명" name="upMenuName" value={upMenuName} onChange={(e) => setUpMenuName(e.target.value)} count={false} readOnly={true} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="메뉴ID" name="menuId" value={menuId} readOnly count={false} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="메뉴명" name="menuName" value={menuName} onChange={(e) => setMenuName(e.target.value)} count={false} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="표출 순서" name="displayOrder" value={displayOrder} onChange={(e) => setDisplayOrder(e.target.value)} count={false} readOnly />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Radio
                                            label="활성화 여부"
                                            name="activeFlag"
                                            options={[
                                                { label: '활성화', value: 'Y' },
                                                { label: '비활성화', value: 'N' },
                                            ]}
                                            value={activeFlag}
                                            onChange={(value) => setActiveFlag(value as ActiveFlagType)}
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Radio
                                            label="로그인 여부"
                                            name="accessAuthedFlagForCreate"
                                            options={[
                                                { label: '로그인 필요', value: 'Y' },
                                                { label: '로그인 불필요', value: 'N' },
                                            ]}
                                            value={accessAuthedFlag as ActiveFlagType}
                                            onChange={(value) => setAccessAuthedFlag(value as ActiveFlagType)}
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="메뉴 링크" name="menuUrlForCreate" value={menuUrl || ''} onChange={(e) => setMenuUrl(e.target.value)} count={false} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Radio
                                            label="컨텐츠 여부"
                                            name="hasContentFlagForCreate"
                                            options={[
                                                { label: '컨텐츠 있음', value: 'Y' },
                                                { label: '컨텐츠 없음', value: 'N' },
                                            ]}
                                            value={hasContentFlag}
                                            onChange={(value) => setHasContentFlag(value as ActiveFlagType)}
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="전문위원회 관리" name="activeExp" value={activeExp || ''} onChange={(e) => setActiveExp(e.target.value)} count={false} />
                                    </div>

                                    {hasContentFlag === 'Y' && (
                                        <FormField.WebEditor
                                            label="내용"
                                            site="portal"
                                            name="content"
                                            value={content}
                                            onChange={(e) => setContent(e.target.value)}
                                            editorConfig={{
                                                id: 'content',
                                                initData: content || '',
                                            }}
                                        />
                                    )}
                                </div>

                                <div className="mt-4 flex justify-end gap-2">
                                    <DeleteFormButton
                                        text="삭제"
                                        onClick={() => {
                                            setIsDeleteModalOpen(true);
                                        }}
                                        disabled={
                                            cmsMenuDataOriginal.some((menu) => menu.upMenuId === selectedMenu?.menuId) || userMenuDataOriginal.some((menu) => menu.upMenuId === selectedMenu?.menuId)
                                        }
                                    />
                                    <UpdateFormButton
                                        text="수정"
                                        onClick={() => {
                                            setIsUpdateModalOpen(true);
                                        }}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1">
                                <div className="flex min-h-48 items-center justify-center border border-gray-300 p-4">
                                    <p className="text-lg font-medium">업데이트할 메뉴를 선택해주세요.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <Transition appear show={isRegisterModalOpen} as={Fragment}>
                    <Dialog as="div" open={isRegisterModalOpen} onClose={handleCloseRegisterModal}>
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
                                        <ModalCloseButton handleCloseModal={handleCloseRegisterModal} />

                                        <ModalTitle title="하위 메뉴 등록" />

                                        <form>
                                            <FormField.Input label="상위메뉴ID" name="upMenuIdForCreate" value={createFormData.upMenuId} count={false} readOnly />
                                            <FormField.Input label="상위메뉴명" name="upMenuNameForCreate" value={createFormData.upMenuName} count={false} readOnly />

                                            <FormField.Input
                                                label="메뉴명"
                                                name="menuNameForCreate"
                                                value={createFormData.menuNameKr}
                                                onChange={(e) => setCreateFormData({ ...createFormData, menuNameKr: e.target.value })}
                                                count={false}
                                            />

                                            <FormField.Radio
                                                label="활성화 여부"
                                                name="activeFlagForCreate"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={createFormData.activeFlag as ActiveFlagType}
                                                onChange={(value) => setCreateFormData({ ...createFormData, activeFlag: value as ActiveFlagType })}
                                            />

                                            <FormField.Radio
                                                label="로그인 여부"
                                                name="accessAuthedFlagForCreate"
                                                options={[
                                                    { label: '로그인 필요', value: 'Y' },
                                                    { label: '로그인 불필요', value: 'N' },
                                                ]}
                                                value={createFormData.accessAuthedFlag as ActiveFlagType}
                                                onChange={(value) => setCreateFormData({ ...createFormData, accessAuthedFlag: value as ActiveFlagType })}
                                            />

                                            <FormField.Input
                                                label="메뉴 링크"
                                                name="menuUrlForCreate"
                                                value={createFormData.menuUrl || ''}
                                                onChange={(e) => setCreateFormData({ ...createFormData, menuUrl: e.target.value })}
                                                count={false}
                                            />

                                            <FormField.Radio
                                                label="컨텐츠 여부"
                                                name="hasContentFlagForCreate"
                                                options={[
                                                    { label: '컨텐츠 있음', value: 'Y' },
                                                    { label: '컨텐츠 없음', value: 'N' },
                                                ]}
                                                value={createFormData.hasContentFlag as ActiveFlagType}
                                                onChange={(value) => setCreateFormData({ ...createFormData, hasContentFlag: value as ActiveFlagType })}
                                            />

                                            <FormField.Input label="전문위원회 관리" name="activeExp" value={activeExp || ''} onChange={(e) => setActiveExp(e.target.value)} count={false} />

                                            {createFormData.hasContentFlag === 'Y' && (
                                                <FormField.WebEditor
                                                    label="내용"
                                                    site="portal"
                                                    name="content"
                                                    value={createFormData.content || ''}
                                                    editorConfig={{
                                                        id: 'content',
                                                        initData: createFormData.content || '',
                                                    }}
                                                />
                                            )}

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton type="button" text="목록" onClick={handleCloseRegisterModal} />
                                                <CreateFormButton
                                                    type="button"
                                                    text="등록"
                                                    onClick={() => {
                                                        setIsCreateModalOpen(true);
                                                    }}
                                                />
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 확인 모달들 */}
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateMenu} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateMenu} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteMenu} type="delete" />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
}
