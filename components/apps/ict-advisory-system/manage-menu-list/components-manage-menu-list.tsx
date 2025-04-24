'use client';

import { useEffect, useState, useCallback, Fragment } from 'react';
import { FormField } from '@/components/common/form/FormField';
import { DeleteFormButton, ListFormButton, UpdateFormButton, CreateFormButton, StatisticsTableButton } from '@/components/common/button/form';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import RegisterButton from '@/components/common/datatable/register-button';
import { Dialog, Transition } from '@headlessui/react';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import CheckModal from '@/components/common/modal/check-modal';
import { GetMenusResponse } from '@/types/advisorySystem/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateMenuSchema, UpdateMenuSchema, CreateMenuType, UpdateMenuType } from '@/types/apps/ict-advisory-system/manage-menu-list/schema';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import MenuList from '../../menuManager/menuList';
import LoadingDialog from '@/components/common/form/Loading';

interface Menus {
    menuId: number;
    upMenuId: number | null;
    menuName: string;
    accessAuthedFlag: string;
    displayOrder: number;
    activeFlag: string;
    outFlag?: string;
    menuUrl: string | null;
    contentFlag: string;
    content: string | null;
    subMenus: Menus[];
}

const defaultCreateFormData = {
    menuName: '',
    upMenuId: '',
    accessAuthedFlag: 'N',
    activeFlag: 'Y',
    outFlag: 'N',
    menuUrl: '',
    content: '',
};

const defaultGetFormData: Menus = {
    menuId: 0,
    upMenuId: null,
    menuName: '',
    displayOrder: 0,
    accessAuthedFlag: 'N',
    activeFlag: 'Y',
    outFlag: 'N',
    menuUrl: '',
    contentFlag: '',
    content: null,
    subMenus: [],
};

type ActiveFlagType = 'Y' | 'N';

export default function TreeMenu() {
    const { getMenus, createMenu, updateMenu, deleteMenu, updateMenuDisplayOrder } = useApiAdvisorySystem();

    const [menuDataOriginal, setMenuDataOriginal] = useState<Menus[]>([]);
    const [menuData, setMenuData] = useState<Menus[]>([]);
    const [menuTreeData, setMenuTreeData] = useState<Menus[]>([]);

    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<Menus | null>(null);
    const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null);

    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [createFormData, setCreateFormData] = useState(defaultCreateFormData);
    const [getFormData, setGetFormData] = useState(defaultGetFormData);

    // 모든 메뉴 여닫기 상태
    const [isAllOpen, setIsAllOpen] = useState(false);

    const toggleAll = () => {
        setIsAllOpen((prev) => !prev);
    };

    const toggleDropdown = useCallback((section: number) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    }, []);

    const {
        handleSubmit: handleMainSubmit,
        formState: { errors: mainErrors },
        setValue: setMainValue,
        reset: resetMainForm,
    } = useForm<UpdateMenuType>({
        resolver: zodResolver(UpdateMenuSchema),
        defaultValues: defaultGetFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const {
        handleSubmit: handleRegisterSubmit,
        formState: { errors: registerErrors },
        setValue: setRegisterValue,
        reset: resetRegisterForm,
    } = useForm<CreateMenuType>({
        resolver: zodResolver(CreateMenuSchema),
        defaultValues: defaultCreateFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onMainSubmit = handleMainSubmit(async (data) => {
        setIsUpdateModalOpen(true);
    });

    const onRegisterSubmit = handleRegisterSubmit(
        async (data) => {
            setIsCreateModalOpen(true);
        },
        (errors) => {
            console.log('errors', errors);
            console.log('createFormData', createFormData);

            // 에러가 발생한 필드의 값을 출력
            Object.keys(errors).forEach((field) => {
                const value = createFormData[field as keyof CreateMenuType];
                console.log(`Error in field ${field}:`, value);
            });
        }
    );

    const buildTreeStructure = (menus: Menus[]): Menus[] => {
        const menuMap: Record<number, Menus> = {};
        const rootMenus: Menus[] = [];

        // 모든 메뉴를 `menuMap`에 저장하면서 `subMenus` 초기화
        menus.forEach((menu) => {
            menuMap[menu.menuId] = { ...menu, subMenus: [] };
        });

        // 각 메뉴를 부모 메뉴에 `subMenus`로 추가
        menus.forEach((menu) => {
            if (menu.upMenuId !== null && menuMap[menu.upMenuId]) {
                menuMap[menu.upMenuId].subMenus.push(menuMap[menu.menuId]);
            } else {
                rootMenus.push(menuMap[menu.menuId]);
            }
        });

        // displayOrder로 정렬 (재귀적으로)
        const sortByDisplayOrder = (menus: Menus[]) => {
            menus.sort((a, b) => a.displayOrder - b.displayOrder);
            menus.forEach((menu) => {
                if (menu.subMenus.length > 0) {
                    sortByDisplayOrder(menu.subMenus);
                }
            });
        };

        sortByDisplayOrder(rootMenus);
        return rootMenus;
    };

    const fetchMenuData = async () => {
        try {
            // 메뉴 데이터 가져오기
            const menuResponse: GetMenusResponse = await getMenus();

            // `cmsMenuList`와 `userMenuList`를 하나의 배열로 합침
            const allMenus: Menus[] = [...menuResponse.cmsMenuList, ...menuResponse.userMenuList];

            // 트리 구조로 변환
            const menuTreeStructure = buildTreeStructure(allMenus);

            // 상태 업데이트
            setMenuData(allMenus); // 원본 데이터 저장
            setMenuTreeData(menuTreeStructure); // 트리 구조 데이터 저장
            setMenuDataOriginal(allMenus);
        } catch (error) {
            console.log('Error fetching menu data:', error);
        }
    };

    useEffect(() => {
        fetchMenuData();
    }, []);

    const handleSelectMenu = (menu: Menus) => {
        setSelectedMenu(menu);
        toggleDropdown(menu.menuId);
        setCreateFormData({ ...createFormData, upMenuId: menu.menuId.toString() });
        setGetFormData({ ...getFormData, ...menu });

        setMainValue('menuId', menu.menuId);
        setMainValue('upMenuId', parseInt(menu.upMenuId));
        setMainValue('menuName', menu.menuName);
        setMainValue('accessAuthedFlag', menu.accessAuthedFlag);
        setMainValue('activeFlag', menu.activeFlag);
        setMainValue('outFlag', menu.outFlag);
        setMainValue('menuUrl', menu.menuUrl || '');
        setMainValue('content', menu.content || '');

        setRegisterValue('upMenuId', parseInt(menu.upMenuId));
        setRegisterValue('activeFlag', defaultCreateFormData.activeFlag);
        setRegisterValue('accessAuthedFlag', defaultCreateFormData.accessAuthedFlag);
        setRegisterValue('outFlag', defaultCreateFormData.outFlag);
    };

    const handleCreateMenu = async () => {
        setIsCreateModalOpen(false);
        if (!selectedMenu) return;
        setIsLoading(true);

        const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? (window as any).DEXT5.getBodyValue('createContent') : '';
        createFormData.content = editorContent;

        try {
            const payload = {
                upMenuId: parseInt(createFormData.upMenuId),
                menuName: createFormData.menuName,
                accessAuthedFlag: createFormData.accessAuthedFlag,
                activeFlag: createFormData.activeFlag,
                outFlag: createFormData.outFlag,
                menuUrl: createFormData.menuUrl || '',
                content: createFormData.content,
            };

            const response = await createMenu(payload);
            console.log('Create response:', response);
            fetchMenuData();
        } catch (error) {
            console.log('Error:', error);
        } finally {
            resetData();
            setIsLoading(false);
        }
    };

    const handleUpdateMenu = async () => {
        setIsUpdateModalOpen(false);
        if (!selectedMenu) return;
        setIsLoading(true);

        const editorContent = (window as any).DEXT5 && (window as any).DEXT5.getBodyValue ? (window as any).DEXT5.getBodyValue('updateContent') : '';
        getFormData.content = editorContent;

        try {
            const payload = {
                menuId: getFormData.menuId,
                upMenuId: getFormData.upMenuId || 0,
                menuName: getFormData.menuName,
                accessAuthedFlag: getFormData.accessAuthedFlag,
                activeFlag: getFormData.activeFlag,
                outFlag: getFormData.outFlag,
                menuUrl: getFormData.menuUrl || '',
                content: getFormData.content,
            };

            const response = await updateMenu(payload);
            console.log('Update response:', response);
            fetchMenuData();
        } catch (error) {
            console.log('Error:', error);
        } finally {
            resetData();
            setIsLoading(false);
        }
    };

    const handleDeleteMenu = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        try {
            const payload = {
                menuId: getFormData.menuId,
            };

            const response = await deleteMenu(payload);
            console.log('Delete response:', response);
            fetchMenuData();
        } catch (error) {
            console.log('Error:', error);
        } finally {
            resetData();
            setSelectedMenu(null);
            setIsLoading(false);
        }
    };

    const resetData = () => {
        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsRegisterModalOpen(false);
        setCreateFormData(defaultCreateFormData);
        // setGetFormData(defaultGetFormData);
    };

    // 순서 변경 가능한 항목인지 확인
    // const isOrderChangeable = (code: Menus, codes: Menus[]) => {
    //     // codeLevel이 3 이상인지 확인
    //     if (code.upMenuId < 3) return false;

    //     // 같은 상위 코드를 가진 항목들 찾기
    //     const siblings = codes.filter((c) => c.upMenuId === code.upMenuId);

    //     // 2개 이상의 형제 항목이 있는지 확인
    //     return siblings.length >= 2;
    // };

    // 같은 레벨의 이전/다음 항목 찾기
    // const findSiblings = (code: Menus, codes: Menus[]): { prev: Menus | null; next: Menus | null } => {
    //     // 같은 상위 코드와 레벨을 가진 항목들 찾기
    //     const siblings = codes.filter((c) => c.upMenuId === code.upMenuId);

    //     // displayOrder로 정렬
    //     siblings.sort((a, b) => a.displayOrder - b.displayOrder);

    //     const currentIndex = siblings.findIndex((c) => c.menuId === code.menuId);

    //     return {
    //         prev: currentIndex > 0 ? siblings[currentIndex - 1] : null,
    //         next: currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null,
    //     };
    // };

    // displayOrder 변경 처리
    // const handleUpdateDisplayOrder = async (menu: Menus, direction: 'up' | 'down', siblings: Menus[]) => {
    //     // 이미 정렬된 형제들을 받아서 사용
    //     siblings.sort((a, b) => a.displayOrder - b.displayOrder);

    //     // 현재 메뉴의 인덱스 찾기
    //     const currentIndex = siblings.findIndex((m) => m.menuId === menu.menuId);

    //     if (currentIndex === -1) {
    //         console.log('현재 메뉴를 형제 메뉴 목록에서 찾을 수 없습니다.');
    //         return;
    //     }

    //     // 이동할 방향에 따라 대상 메뉴 선택
    //     const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

    //     // 범위 체크
    //     if (targetIndex < 0 || targetIndex >= siblings.length) {
    //         return;
    //     }

    //     const targetMenu = siblings[targetIndex];

    //     // 요청 데이터 생성
    //     const request = [
    //         {
    //             menuId: menu.menuId,
    //             displayOrder: targetMenu.displayOrder,
    //         },
    //         {
    //             menuId: targetMenu.menuId,
    //             displayOrder: menu.displayOrder,
    //         },
    //     ];

    //     try {
    //         await updateMenuDisplayOrder(request);
    //         fetchMenuData();
    //     } catch (error) {
    //         console.log('Error updating display order:', error);
    //     }
    // };

    const handleUpdateDisplayOrder = async (menuItem: Menus, direction: 'up' | 'down') => {
        if (!menuItem || !menuItem.id) {
            return;
        }

        // 메뉴 찾기 (menuItem.id 사용)
        const targetMenu = menuData.find((m) => m.menuId === menuItem.id);

        // targetMenu가 없으면 실행 중단
        if (!targetMenu) {
            return;
        }

        try {
            // targetMenu가 존재하는 경우만 실행
            let siblings = menuData.filter((m) => m.upMenuId === targetMenu.upMenuId);

            if (siblings.length <= 1) {
                return;
            }

            siblings.sort((a, b) => a.displayOrder - b.displayOrder);

            const currentIndex = siblings.findIndex((m) => m.menuId === targetMenu.menuId);
            if (currentIndex === -1) {
                return;
            }

            const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
            if (targetIndex < 0 || targetIndex >= siblings.length) {
                return;
            }

            const swapMenu = siblings[targetIndex];

            const request = [
                { menuId: swapMenu.menuId, displayOrder: targetMenu.displayOrder }, // 기존 menuItem의 순서로 이동
                { menuId: targetMenu.menuId, displayOrder: swapMenu.displayOrder }, // 기존 targetMenu의 순서로 이동
            ];

            await updateMenuDisplayOrder(request);
            await fetchMenuData();
        } catch (error) {
            console.log('Error updating display order:', error);
        }
    };

    const handleCloseRegisterModal = async () => {
        setIsRegisterModalOpen(false);
        resetRegisterForm();
    };

    const menuItemMapper = (_item: Menus): MenuItem => ({
        id: _item.menuId,
        upMenuId: _item.upMenuId,
        name: _item.menuName,
        child: _item.subMenus?.map(menuItemMapper) || [],
    });

    // 목록 클릭 시, 오른쪽에 데이터 띄우는 함수
    const handleOnclick = (_item: any) => {
        // CMS 메뉴에서 찾기
        const targetMenu = menuData.find((menu) => menu.menuId === _item.id);

        if (targetMenu) {
            handleSelectMenu(targetMenu);
            setSelectedMenuId(_item.id);
        } else {
            console.log(`메뉴를 찾을 수 없음 (ID: ${_item.id})`);
        }
    };

    const renderMenu = () => {
        const mappedMenuData = menuTreeData.map(menuItemMapper);

        return (
            <div className="mb-2">
                {mappedMenuData.map((item, index) => (
                    <div key={item.id} className={index !== 0 ? 'mt-2' : ''}>
                        <MenuList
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
                    </div>
                ))}
            </div>
        );
    };

    // const renderMenu = (menus: Menus[]) =>
    //     menus.map((menu) => {
    //         // 현재 렌더링 중인 메뉴들(같은 레벨의 형제들) 중에서 같은 부모를 가진 항목들 찾기
    //         const siblings = menus.filter((m) => m.upMenuId === menu.upMenuId);
    //         // 형제가 2개 이상인 경우에만 순서 변경 버튼 표시
    //         const showOrderButtons = siblings.length > 1;

    //         // 현재 메뉴의 형제 중 첫 번째인지, 마지막인지 확인
    //         siblings.sort((a, b) => a.displayOrder - b.displayOrder);
    //         const isFirst = siblings[0].menuId === menu.menuId;
    //         const isLast = siblings[siblings.length - 1].menuId === menu.menuId;

    //         return (
    //             <li key={menu.menuId} className="">
    //                 <div
    //                     className="flex cursor-pointer items-center rounded p-1 hover:bg-gray-200"
    //                     onClick={(e) => {
    //                         e.stopPropagation();
    //                         handleSelectMenu(menu);
    //                     }}
    //                 >
    //                     {/* 순서 변경 버튼은 형제가 2개 이상인 경우에만 표시 */}
    //                     {showOrderButtons && (
    //                         <div className="mr-1 flex">
    //                             <button
    //                                 className={`text-gray-500 ${!isFirst ? 'hover:text-gray-700' : 'cursor-not-allowed opacity-50'}`}
    //                                 onClick={(e) => {
    //                                     e.stopPropagation();
    //                                     if (!isFirst) {
    //                                         handleUpdateDisplayOrder(menu, 'up', siblings);
    //                                     }
    //                                 }}
    //                                 disabled={isFirst}
    //                             >
    //                                 ↑
    //                             </button>
    //                             <button
    //                                 className={`px-1 text-gray-500 ${!isLast ? 'hover:text-gray-700' : 'cursor-not-allowed opacity-50'}`}
    //                                 onClick={(e) => {
    //                                     e.stopPropagation();
    //                                     if (!isLast) {
    //                                         handleUpdateDisplayOrder(menu, 'down', siblings);
    //                                     }
    //                                 }}
    //                                 disabled={isLast}
    //                             >
    //                                 ↓
    //                             </button>
    //                         </div>
    //                     )}
    //                     {menu.subMenus.length > 0 && (
    //                         <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">{openSections[menu.menuId] ? '-' : '+'}</span>
    //                     )}
    //                     <span className={menu.activeFlag === 'N' ? 'text-gray-400' : ''}>{menu.menuName}</span>
    //                 </div>
    //                 {openSections[menu.menuId] && menu.subMenus.length > 0 && <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">{renderMenu(menu.subMenus)}</ul>}
    //             </li>
    //         );
    //     });

    return (
        <div className="panel mt-0">
            <>
                <div className="flex h-[calc(100vh-160px)]">
                    <div className="flex w-[440px] flex-col border-r border-gray-300 pr-6">
                        <div className="flex items-center justify-end pb-4">
                            <StatisticsTableButton text="전체" onClick={toggleAll} show={isAllOpen} />
                        </div>
                        <div className="h-full overflow-hidden overflow-y-auto">
                            <ul className="list-none overflow-hidden text-sm">{renderMenu(menuTreeData)}</ul>
                        </div>
                    </div>

                    <div className="max-h-full flex-1 overflow-y-auto">
                        {selectedMenu ? (
                            <div className="flex-1 pl-6">
                                <RegisterButton
                                    text="하위 메뉴 등록"
                                    onClick={() => {
                                        setIsRegisterModalOpen(true);
                                    }}
                                    className="mb-4 flex items-center justify-end"
                                />

                                <div className="border border-gray-300 p-4">
                                    <form onSubmit={onMainSubmit}>
                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="상위메뉴ID"
                                                name="upMenuId"
                                                value={getFormData.upMenuId?.toString() || ''}
                                                onChange={(e) => {
                                                    setGetFormData({ ...getFormData, upMenuId: parseInt(e.target.value) });
                                                    setMainValue('upMenuId', parseInt(e.target.value));
                                                }}
                                                count={false}
                                                required
                                                readOnly
                                                error={mainErrors.upMenuId?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input label="메뉴ID" name="menuId" value={getFormData.menuId.toString()} readOnly count={false} required error={mainErrors.menuId?.message} />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="메뉴명"
                                                name="menuName"
                                                value={getFormData.menuName}
                                                onChange={(e) => {
                                                    setGetFormData({ ...getFormData, menuName: e.target.value });
                                                    setMainValue('menuName', e.target.value);
                                                }}
                                                count={false}
                                                required
                                                error={mainErrors.menuName?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input label="표출 순서" name="displayOrder" value={getFormData.displayOrder.toString()} count={false} readOnly />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Radio
                                                label="활성여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={getFormData.activeFlag as ActiveFlagType}
                                                onChange={(value) => {
                                                    setGetFormData({ ...getFormData, activeFlag: value as ActiveFlagType });
                                                    setMainValue('activeFlag', value as ActiveFlagType);
                                                }}
                                                required
                                                error={mainErrors.activeFlag?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Radio
                                                label="로그인여부"
                                                name="accessAuthedFlag"
                                                options={[
                                                    { label: '비로그인', value: 'N' },
                                                    { label: '로그인', value: 'Y' },
                                                ]}
                                                value={getFormData.accessAuthedFlag as ActiveFlagType}
                                                onChange={(value) => {
                                                    setGetFormData({ ...getFormData, accessAuthedFlag: value as ActiveFlagType });
                                                    setMainValue('accessAuthedFlag', value as ActiveFlagType);
                                                }}
                                                required
                                                error={mainErrors.accessAuthedFlag?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Radio
                                                label="외부 링크 여부"
                                                name="outFlag"
                                                options={[
                                                    { label: '외부링크', value: 'Y' },
                                                    { label: '내부링크', value: 'N' },
                                                ]}
                                                value={getFormData.outFlag as ActiveFlagType}
                                                onChange={(value) => {
                                                    setGetFormData({ ...getFormData, outFlag: value as ActiveFlagType });
                                                    setMainValue('outFlag', value as ActiveFlagType);
                                                }}
                                                required
                                                error={mainErrors.outFlag?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="메뉴URL"
                                                name="menuUrl"
                                                value={getFormData.menuUrl || ''}
                                                onChange={(e) => {
                                                    setGetFormData({ ...getFormData, menuUrl: e.target.value });
                                                    setMainValue('menuUrl', e.target.value);
                                                }}
                                                count={false}
                                                // required
                                                error={mainErrors.menuUrl?.message}
                                            />
                                        </div>

                                        <FormField.WebEditor
                                            key={getFormData.menuId}
                                            label="콘텐츠"
                                            name="updateContent"
                                            value={getFormData.content || ''}
                                            site="cnsut"
                                            editorConfig={{
                                                id: 'updateContent',
                                                initData: getFormData.content || '',
                                            }}
                                            error={mainErrors.content?.message}
                                        />

                                        <div className="mt-4 flex justify-end gap-2">
                                            <DeleteFormButton
                                                text="삭제"
                                                onClick={() => {
                                                    setIsDeleteModalOpen(true);
                                                }}
                                                disabled={menuDataOriginal.some(menu => menu.upMenuId === selectedMenu?.menuId)}
                                            />
                                            <UpdateFormButton
                                                text="저장"
                                                type="submit"
                                                onClick={() => {
                                                    handleUpdateContent({
                                                        setValue: setMainValue,
                                                        setFormData: setGetFormData,
                                                        formData: getFormData,
                                                        parameterName: 'content',
                                                    });
                                                }}
                                            />
                                        </div>
                                    </form>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 pl-6">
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

                                        <form onSubmit={onRegisterSubmit}>
                                            <FormField.Input
                                                label="상위메뉴ID"
                                                name="upMenuIdForCreate"
                                                value={createFormData.upMenuId}
                                                count={false}
                                                readOnly
                                                required
                                                error={registerErrors.upMenuId?.message}
                                            />

                                            <FormField.Input
                                                label="메뉴명"
                                                name="menuNameForCreate"
                                                value={createFormData.menuName}
                                                onChange={(e) => {
                                                    setCreateFormData({ ...createFormData, menuName: e.target.value });
                                                    setRegisterValue('menuName', e.target.value);
                                                }}
                                                count={false}
                                                required
                                                error={registerErrors.menuName?.message}
                                            />

                                            <FormField.Radio
                                                label="활성화 여부"
                                                name="activeFlagForCreate"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={createFormData.activeFlag as ActiveFlagType}
                                                onChange={(value) => {
                                                    setCreateFormData({ ...createFormData, activeFlag: value as ActiveFlagType });
                                                    setRegisterValue('activeFlag', value);
                                                }}
                                                required
                                                error={registerErrors.activeFlag?.message}
                                            />

                                            <FormField.Radio
                                                label="로그인 여부"
                                                name="accessAuthedFlagForCreate"
                                                options={[
                                                    { label: '비로그인', value: 'N' },
                                                    { label: '로그인', value: 'Y' },
                                                ]}
                                                value={createFormData.accessAuthedFlag as ActiveFlagType}
                                                onChange={(value) => {
                                                    setCreateFormData({ ...createFormData, accessAuthedFlag: value as ActiveFlagType });
                                                    setRegisterValue('accessAuthedFlag', value);
                                                }}
                                                required
                                                error={registerErrors.accessAuthedFlag?.message}
                                            />

                                            <FormField.Radio
                                                label="외부 링크 여부"
                                                name="outFlagForCreate"
                                                options={[
                                                    { label: '외부링크', value: 'Y' },
                                                    { label: '내부링크', value: 'N' },
                                                ]}
                                                value={createFormData.outFlag as ActiveFlagType}
                                                onChange={(value) => {
                                                    setCreateFormData({ ...createFormData, outFlag: value as ActiveFlagType });
                                                    setRegisterValue('outFlag', value);
                                                }}
                                                required
                                                error={registerErrors.outFlag?.message}
                                            />

                                            <FormField.Input
                                                label="메뉴URL"
                                                name="menuUrlForCreate"
                                                value={createFormData.menuUrl}
                                                onChange={(e) => {
                                                    setCreateFormData({ ...createFormData, menuUrl: e.target.value });
                                                    setRegisterValue('menuUrl', e.target.value);
                                                }}
                                                count={false}
                                                error={registerErrors.menuUrl?.message}
                                            />

                                            <FormField.WebEditor
                                                label="콘텐츠"
                                                name="createContent"
                                                value={createFormData.content || ''}
                                                site="cnsut"
                                                editorConfig={{
                                                    id: 'createContent',
                                                    initData: createFormData.content || '',
                                                }}
                                                error={registerErrors.content?.message}
                                            />

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton type="button" text="목록" onClick={handleCloseRegisterModal} />
                                                <CreateFormButton
                                                    type="submit"
                                                    text="등록"
                                                    onClick={() => {
                                                        handleUpdateContent({
                                                            setValue: setRegisterValue,
                                                            setFormData: setCreateFormData,
                                                            formData: createFormData,
                                                            parameterName: 'content',
                                                        });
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

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateMenu} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateMenu} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteMenu} type="delete" />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
}
