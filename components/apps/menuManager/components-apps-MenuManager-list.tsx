'use client';

import { useEffect, useState, useCallback, Fragment } from 'react';
import { FormField } from '@/components/common/form/FormField';
import { DeleteFormButton, ListFormButton, UpdateFormButton, CreateFormButton } from '@/components/common/button/form';
import { useApiPortals } from '@/services/portals';
import RegisterButton from '@/components/common/datatable/register-button';
import { Dialog, Transition } from '@headlessui/react';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import CheckModal from '@/components/common/modal/check-modal';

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
    accessAuthedFlag: 'Y',
    menuUrl: '' as null | string,
    hasContentFlag: 'N',
    content: '' as null | string,
}

type ActiveFlagType = 'Y' | 'N';

export default function TreeMenu() {
    const { 
        postGetCmsMenusAuth,
        postGetUserMenusAuth,
        postCreateMenuAuth,
        postUpdateMenuAuth,
        postUpdateMenuDisplayOrderAuth,
        postGetMenuContent,
    } = useApiPortals();
    
    const [cmsMenuData, setCmsMenuData] = useState<CMS_Menu[]>([]);
    const [userMenuData, setUserMenuData] = useState<User_Menu[]>([]);
    const [cmsMenuTreeData, setCmsMenuTreeData] = useState<CMS_Menu[]>([]);
    const [userMenuTreeData, setUserMenuTreeData] = useState<User_Menu[]>([]);
    
    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [createFormData, setCreateFormData] = useState(defaultCreateFormData);

    // 각 필드별 상태 추가
    const [upMenuId, setUpMenuId] = useState<string>('');
    const [upMenuName, setUpMenuName] = useState<string>('');
    const [menuId, setMenuId] = useState<string>('');
    const [menuName, setMenuName] = useState('');
    const [displayOrder, setDisplayOrder] = useState<string>('');
    const [activeFlag, setActiveFlag] = useState<ActiveFlagType>('Y');
    const [accessAuthedFlag, setAccessAuthedFlag] = useState<ActiveFlagType>('Y');
    const [menuUrl, setMenuUrl] = useState<string>('');
    const [hasContentFlag, setHasContentFlag] = useState<ActiveFlagType>('N');
    const [content, setContent] = useState<string>('');

    // 확인 모달 상태
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const toggleDropdown = useCallback((section: number, targetState?: boolean) => {
        setOpenSections((prev) => {
            // 현재 섹션의 상태를 결정 (targetState가 제공되면 사용, 아니면 토글)
            const newState = targetState !== undefined ? targetState : !prev[section];
            
            // 기본 업데이트는 현재 섹션의 상태만 변경
            const updatedState = { ...prev, [section]: newState };
            
            // 만약 섹션을 닫는 경우(false), 모든 하위 메뉴도 닫아야 함
            if (newState === false) {
                // CMS 메뉴에서 하위 메뉴 찾기 및 닫기
                const findAndCloseChildren = (menuId: number, menus: CMS_Menu[] | User_Menu[]) => {
                    menus.forEach(menu => {
                        if (menu.upMenuId === menuId) {
                            // 직접적인 자식 메뉴 닫기
                            updatedState[menu.menuId] = false;
                            // 해당 자식의 자식들도 재귀적으로 닫기
                            findAndCloseChildren(menu.menuId, menus);
                        }
                    });
                };
                
                // CMS와 User 메뉴 모두에서 하위 메뉴 찾아 닫기
                findAndCloseChildren(section, cmsMenuData);
                findAndCloseChildren(section, userMenuData);
            }
            
            return updatedState;
        });
    }, [cmsMenuData, userMenuData]);

    // CMS 메뉴 계층 구조 생성 함수
    const buildCmsMenuTreeStructure = (menus: CMS_Menu[]): CMS_Menu[] => {
        const menuMap: Record<number, CMS_Menu> = {};
        const rootMenus: CMS_Menu[] = [];

        // 모든 메뉴를 map에 저장
        menus.forEach(menu => {
            menuMap[menu.menuId] = { ...menu, subMenus: [] };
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
        const sortByDisplayOrder = (menus: CMS_Menu[]) => {
            menus.sort((a, b) => a.displayOrder - b.displayOrder);
            menus.forEach(menu => {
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
        menus.forEach(menu => {
            menuMap[menu.menuId] = { ...menu, subMenus: [] };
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
        const sortByDisplayOrder = (menus: User_Menu[]) => {
            menus.sort((a, b) => a.displayOrder - b.displayOrder);
            menus.forEach(menu => {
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
            console.log('API에서 받은 CMS 메뉴 원본 데이터:', cmsResponse.map(m => ({id: m.menuId, name: m.menuName, upId: m.upMenuId})));
            setCmsMenuData(cmsResponse);
            const cmsTreeStructure = buildCmsMenuTreeStructure(cmsResponse);
            console.log(cmsTreeStructure)
            setCmsMenuTreeData(cmsTreeStructure);
            
            // User 메뉴 데이터 가져오기
            const userResponse = await postGetUserMenusAuth({});
            console.log('API에서 받은 User 메뉴 원본 데이터:', userResponse.map(m => ({id: m.menuId, name: m.menuName, upId: m.upMenuId})));
            setUserMenuData(userResponse);
            const userTreeStructure = buildUserMenuTreeStructure(userResponse);
            setUserMenuTreeData(userTreeStructure);

            // 최초 로드 시에만 모든 메뉴를 닫힌 상태로 초기화
            if (Object.keys(openSections).length === 0) {
                const initialOpenSections: Record<number, boolean> = {};
                [...cmsResponse, ...userResponse].forEach(menu => {
                    initialOpenSections[menu.menuId] = false;
                });
                setOpenSections(initialOpenSections);
            }
        } catch (error) {
            console.error('Error fetching menu data:', error);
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
            console.error('Error fetching menu content:', error);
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
            console.error('Error fetching menu content:', error);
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

        toggleDropdown(menu.menuId);
        setCreateFormData({ ...createFormData, upMenuId: menu.menuId.toString() });
    };

    const handleCreateMenu = async () => {
        setIsCreateModalOpen(false);

        if (!selectedMenu) return;

        const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? 
                             (window as any).DEXT5.getBodyValue('content') : '';
        createFormData.content = editorContent;

        try {
            const request = {
                upMenuId: createFormData.upMenuId,
                menuNameKr: createFormData.menuNameKr,
                activeFlag: createFormData.activeFlag,
                accessAuthedFlag: createFormData.accessAuthedFlag,
                menuUrl: createFormData.menuUrl || null,
                // hasContentFlag: createFormData.hasContentFlag,
                content: createFormData.hasContentFlag === "Y" ? createFormData.content || null : null,
            };

            const response = await postCreateMenuAuth(request);
            console.log('Create response:', response);
            fetchMenuData();
        } catch (error) {
            console.error('Error:', error);
        } finally {
            resetData();
        }
    };
    
    const handleUpdateMenu = async () => {
        if (!selectedMenu) return;

        const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? 
                             (window as any).DEXT5.getBodyValue('content') : '';
        setContent(editorContent);
        
        try {
            const payload = {
                menuId: parseInt(menuId),
                // upMenuId: upMenuId ? parseInt(upMenuId) : null,
                menuNameKr: menuName,
                activeFlag: activeFlag,
                // displayOrder: parseInt(displayOrder),
                accessAuthedFlag: accessAuthedFlag,
                menuUrl: menuUrl,
                // hasContentFlag: hasContentFlag,
                content: hasContentFlag === "Y" ? editorContent : null,
            };

            const response = await postUpdateMenuAuth(payload);
            console.log('Update response:', response);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            resetData();
        }
        fetchMenuData();
    };

    const handleDeleteMenu = async () => {
        if (!selectedMenu) return;
        
        try {
            const payload = {
                menuId: selectedMenu.menuId,
            };

            // API가 존재한다고 가정
            // const response = await postDeleteMenuAuth(payload);
            console.log('Delete payload:', payload);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            resetData();
        }
        fetchMenuData();
        setSelectedMenu(null);
    };

    const resetData = () => {
        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsRegisterModalOpen(false);
        setCreateFormData({...defaultCreateFormData, upMenuId: selectedMenu?.menuId.toString() || createFormData.upMenuId});
    };

    // displayOrder 변경 처리
    const handleUpdateDisplayOrder = async (menu: Menu, direction: 'up' | 'down') => {
        try {
            
            // 특정 속성으로 타입을 구분하기보다는 출처를 기준으로 구분하는 것이 더 정확합니다
            let isUserMenu = false;
            let menuSource = 'CMS';
            
            // 먼저 원본 데이터에서 메뉴를 찾아봅니다
            let foundInCms = cmsMenuData.some(m => m.menuId === menu.menuId);
            let foundInUser = userMenuData.some(m => m.menuId === menu.menuId);
            
            
            // 두 배열에서 모두 찾지 못한 경우 (트리 구조에서만 존재하는 경우)
            if (!foundInCms && !foundInUser) {
                // 속성으로 구분
                isUserMenu = 'accessAuthedFlag' in menu;
                menuSource = isUserMenu ? 'User (속성으로 추측)' : 'CMS (속성으로 추측)';
            } else {
                // 원본 데이터에서 찾은 경우
                isUserMenu = foundInUser;
                menuSource = foundInUser ? 'User' : 'CMS';
            }
            
            
            // 소스에 따라 적절한 배열에서 형제 찾기
            let siblings = [];
            if (isUserMenu) {
                siblings = userMenuData.filter(m => m.upMenuId === menu.upMenuId);
            } else {
                siblings = cmsMenuData.filter(m => m.upMenuId === menu.upMenuId);
            }
            
            
            // 형제가 없으면 이동 불가
            if (siblings.length <= 1) {
                return;
            }
            
            // displayOrder로 정렬
            siblings.sort((a, b) => a.displayOrder - b.displayOrder);
            
            // 현재 메뉴의 인덱스 찾기
            const currentIndex = siblings.findIndex(m => m.menuId === menu.menuId);
            
            if (currentIndex === -1) {
                // console.error('현재 메뉴를 형제 메뉴 목록에서 찾을 수 없습니다.');
                return;
            }
            
            // 이동할 방향에 따라 대상 메뉴 선택
            const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
            
            // 범위 체크
            if (targetIndex < 0) {
                return;
            }
            
            if (targetIndex >= siblings.length) {
                return;
            }
            
            const targetMenu = siblings[targetIndex];
            
            
            // 요청 데이터 생성
            const request = [
                {
                    menuId: menu.menuId,
                    displayOrder: targetMenu.displayOrder,
                },
                {
                    menuId: targetMenu.menuId,
                    displayOrder: menu.displayOrder,
                }
            ];
            
            
            // API 호출 - 여기가 실제 API를 호출하는 부분입니다
            const response = await postUpdateMenuDisplayOrderAuth(request);
            
            // 성공 시 데이터 다시 로드
            if (response) {
                await fetchMenuData();
            }
        } catch (error) {
        }
    };

    // CMS 메뉴 렌더링
    const renderCmsMenu = (menus: CMS_Menu[]) =>
        menus.map((menu) => (
            <li key={menu.menuId} className="">
                <div
                    className="flex cursor-pointer items-center rounded p-1 hover:bg-gray-200"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleSelectMenu(menu);
                    }}
                >
                    {/* 순서 변경 버튼 표시 조건 수정 */}
                    {cmsMenuData.filter(m => m.upMenuId === menu.upMenuId).length > 1 && (
                        <div className="flex mr-1">
                            <button
                                className="text-gray-500 hover:text-gray-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // 추가 검사 - 첫 번째 항목이 아닌 경우만 위로 이동 가능
                                    const siblings = cmsMenuData.filter(m => m.upMenuId === menu.upMenuId);
                                    siblings.sort((a, b) => a.displayOrder - b.displayOrder);
                                    const isFirst = siblings[0].menuId === menu.menuId;
                                    if (!isFirst) {
                                        handleUpdateDisplayOrder(menu, 'up');
                                    } else {
                                        console.log('이미 첫 번째 항목입니다.');
                                    }
                                }}
                            >
                                ↑
                            </button>
                            <button
                                className="px-1 text-gray-500 hover:text-gray-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // 추가 검사 - 마지막 항목이 아닌 경우만 아래로 이동 가능
                                    const siblings = cmsMenuData.filter(m => m.upMenuId === menu.upMenuId);
                                    siblings.sort((a, b) => a.displayOrder - b.displayOrder);
                                    const isLast = siblings[siblings.length - 1].menuId === menu.menuId;
                                    if (!isLast) {
                                        handleUpdateDisplayOrder(menu, 'down');
                                    } else {
                                        console.log('이미 마지막 항목입니다.');
                                    }
                                }}
                            >
                                ↓
                            </button>
                        </div>
                    )}
                    {menu.subMenus && menu.subMenus.length > 0 && (
                        <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                            {openSections[menu.menuId] ? '-' : '+'}
                        </span>
                    )}
                    <span className={menu.activeFlag === 'N' ? 'text-gray-400' : ''}>
                        {menu.menuName}
                    </span>
                </div>
                {openSections[menu.menuId] && menu.subMenus && menu.subMenus.length > 0 && (
                    <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                        {renderCmsMenu(menu.subMenus)}
                    </ul>
                )}
            </li>
        ));

    // User 메뉴 렌더링
    const renderUserMenu = (menus: User_Menu[]) =>
        menus.map((menu) => (
            <li key={menu.menuId} className="">
                <div
                    className="flex cursor-pointer items-center rounded p-1 hover:bg-gray-200"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleSelectMenu(menu);
                    }}
                >
                    {/* 순서 변경 버튼 표시 조건 수정 */}
                    {userMenuData.filter(m => m.upMenuId === menu.upMenuId).length > 1 && (
                        <div className="flex mr-2">
                            <button
                                className="text-gray-500 hover:text-gray-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // 추가 검사 - 첫 번째 항목이 아닌 경우만 위로 이동 가능
                                    const siblings = userMenuData.filter(m => m.upMenuId === menu.upMenuId);
                                    siblings.sort((a, b) => a.displayOrder - b.displayOrder);
                                    const isFirst = siblings[0].menuId === menu.menuId;
                                    if (!isFirst) {
                                        handleUpdateDisplayOrder(menu, 'up');
                                    } else {
                                        console.log('이미 첫 번째 항목입니다.');
                                    }
                                }}
                            >
                                ↑
                            </button>
                            <button
                                className="px-1 text-gray-500 hover:text-gray-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // 추가 검사 - 마지막 항목이 아닌 경우만 아래로 이동 가능
                                    const siblings = userMenuData.filter(m => m.upMenuId === menu.upMenuId);
                                    siblings.sort((a, b) => a.displayOrder - b.displayOrder);
                                    const isLast = siblings[siblings.length - 1].menuId === menu.menuId;
                                    if (!isLast) {
                                        handleUpdateDisplayOrder(menu, 'down');
                                    } else {
                                        console.log('이미 마지막 항목입니다.');
                                    }
                                }}
                            >
                                ↓
                            </button>
                        </div>
                    )}
                    {menu.subMenus && menu.subMenus.length > 0 && (
                        <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                            {openSections[menu.menuId] ? '-' : '+'}
                        </span>
                    )}
                    <span className={menu.activeFlag === 'N' ? 'text-gray-400' : ''}>
                        {menu.menuName}
                    </span>
                </div>
                {openSections[menu.menuId] && menu.subMenus && menu.subMenus.length > 0 && (
                    <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                        {renderUserMenu(menu.subMenus)}
                    </ul>
                )}
            </li>
        ));

    return (
        <div className="panel mt-0">
            <>
                <div className="flex h-[calc(100vh-160px)]">
                    <div className="min-w-[300px] w-1/5 border-r border-gray-300 py-4 max-h-full overflow-y-auto">
                        {/* <h2 className="mb-2 font-bold">CMS 메뉴</h2> */}
                        <ul className="list-none text-sm">{renderCmsMenu(cmsMenuTreeData)}</ul>
                        
                        {/* <h2 className="mb-2 mt-4 font-bold">사용자 메뉴</h2> */}
                        <ul className="list-none text-sm">{renderUserMenu(userMenuTreeData)}</ul>
                    </div>

                    <div className="flex-1 max-h-full overflow-y-auto">
                        {selectedMenu ? (
                            <div className="flex-1 px-6">
                                <RegisterButton
                                    text="하위 메뉴 등록"
                                    onClick={() => {setIsRegisterModalOpen(true)}}
                                    className="mb-4 flex items-center justify-end"
                                />

                                <div className="border border-gray-300 p-4">
                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="상위메뉴ID" 
                                            name="upMenuId" 
                                            value={upMenuId} 
                                            onChange={(e) => setUpMenuId(e.target.value)} 
                                            count={false} 
                                            readOnly={true}
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="상위메뉴명" 
                                            name="upMenuName" 
                                            value={upMenuName} 
                                            onChange={(e) => setUpMenuName(e.target.value)} 
                                            count={false} 
                                            readOnly={true}
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="메뉴ID" 
                                            name="menuId" 
                                            value={menuId} 
                                            readOnly 
                                            count={false} 
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="메뉴명" 
                                            name="menuName" 
                                            value={menuName} 
                                            onChange={(e) => setMenuName(e.target.value)} 
                                            count={false} 
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="표시 순서" 
                                            name="displayOrder" 
                                            value={displayOrder} 
                                            onChange={(e) => setDisplayOrder(e.target.value)} 
                                            count={false} 
                                            readOnly
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Radio
                                            label="상태메뉴"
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
                                        <FormField.Input
                                            label="메뉴 URL"
                                            name="menuUrlForCreate"
                                            value={menuUrl || ''}
                                            onChange={(e) => setMenuUrl(e.target.value)}
                                            count={false}
                                        />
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
                                    <DeleteFormButton text="삭제" onClick={() => {setIsDeleteModalOpen(true)}} />
                                    <UpdateFormButton text="수정" onClick={() => {setIsUpdateModalOpen(true)}} />
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 px-6">                        
                                <div className="flex min-h-48 items-center justify-center border border-gray-300 p-4">
                                    <p className="text-lg font-medium">업데이트할 메뉴를 선택해주세요.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <Transition appear show={isRegisterModalOpen} as={Fragment}>
                    <Dialog as="div" open={isRegisterModalOpen} onClose={() => setIsRegisterModalOpen(false)}>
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
                                        <ModalCloseButton handleCloseModal={() => setIsRegisterModalOpen(false)} />

                                        <ModalTitle title="하위 메뉴 등록" />

                                        <form>
                                            <FormField.Input 
                                                label="상위메뉴ID" 
                                                name="upMenuIdForCreate"
                                                value={createFormData.upMenuId} 
                                                count={false}
                                                readOnly
                                            />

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
                                                label="메뉴 URL"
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
                                                <ListFormButton
                                                    type="button"
                                                    text="목록"
                                                    onClick={() => {}}
                                                />
                                                <CreateFormButton
                                                    type="button"
                                                    text="등록"
                                                    onClick={() => {setIsCreateModalOpen(true)}}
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
            </>
        </div>
    );
}
