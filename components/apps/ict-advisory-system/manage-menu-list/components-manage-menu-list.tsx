'use client';

import { useEffect, useState, useCallback, Fragment } from 'react';
import { FormField } from '@/components/common/form/FormField';
import { DeleteFormButton, ListFormButton, UpdateFormButton, CreateFormButton } from '@/components/common/button/form';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import RegisterButton from '@/components/common/datatable/register-button';
import { Dialog, Transition } from '@headlessui/react';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import CheckModal from '@/components/common/modal/check-modal';
import { GetMenusResponse } from '@/types/advisorySystem/types';
import { parse } from 'path';

interface Menus {
    menuId: number;
    upMenuId: number;
    menuName: string;
    accessAuthedFlag: string;
    displayOrder: number;
    activeFlag: string;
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
    menuUrl: '',
    content: '',

}

const defaultGetFormData: Menus = {
    menuId: 0,
    upMenuId: 0,
    menuName: '',
    displayOrder: 0,
    accessAuthedFlag: 'N',
    activeFlag: 'Y',
    menuUrl: null,
    contentFlag: '',
    content: null,
    subMenus: [],
}

type ActiveFlagType = 'Y' | 'N';

export default function TreeMenu() {
    const { getMenus, createMenu, updateMenu, deleteMenu, updateMenuDisplayOrder } = useApiAdvisorySystem();
    const [menuDataOriginal, setMenuDataOriginal] = useState<GetMenusResponse>({} as GetMenusResponse);
    const [menuData, setMenuData] = useState<Menus[]>([]);
    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<Menus | null>(null);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [createFormData, setCreateFormData] = useState(defaultCreateFormData);
    const [getFormData, setGetFormData] = useState(defaultGetFormData);

    // 각 필드별 상태 추가
    let cmsMenuId: number[] = []
    let userMenuId: number[] = []

    // const [upMenuId, setUpMenuId] = useState<string>('');
    // const [menuId, setMenuId] = useState<string>('');
    // const [menuName, setMenuName] = useState('');
    // const [displayOrder, setDisplayOrder] = useState<string>('');
    // const [accessAuthedFlag, setAccessAuthedFlag] = useState<ActiveFlagType>('Y');
    // const [activeFlag, setActiveFlag] = useState<ActiveFlagType>('Y');
    // const [menuUrl, setMenuUrl] = useState('');
    // const [contentFlag, setContentFlag] = useState('');
    // const [content, setContent] = useState('');

    // 확인 모달 상태
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const toggleDropdown = useCallback((section: number) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    }, []);

    const buildTreeStructure = (codes: GetMenusResponse): Menus[] => {
        // codeLevel 별로 코드 그룹화
        const codesByLevel = new Map<number, Menus[]>();
        
        // 각 레벨별로 코드 분류
        codes.cmsMenuList.forEach(code => {
            if (!codesByLevel.has(code.upMenuId)) {
                codesByLevel.set(code.upMenuId, []);
            }
            codesByLevel.get(code.upMenuId)?.push({ ...code, subMenus: [] });
            cmsMenuId.push(code.menuId);
        });
        codes.userMenuList.forEach(code => {
            if (!codesByLevel.has(code.upMenuId)) {
                codesByLevel.set(code.upMenuId, []);
            }
            codesByLevel.get(code.upMenuId)?.push({ ...code, subMenus: [] });
            userMenuId.push(code.menuId);
        });

        // 최상위 레벨(1) 코드 가져오기
        const rootCodes = codesByLevel.get(1) || [];

        // 각 레벨에 대해 부모-자식 관계 설정
        for (let level = 2; level <= Math.max(...Array.from(codesByLevel.keys())); level++) {
            const currentLevelCodes = codesByLevel.get(level) || [];
            
            currentLevelCodes.forEach(currentCode => {
                if (currentCode.upMenuId) {
                    // 모든 이전 레벨의 코드들 중에서 부모 찾기
                    for (let parentLevel = 1; parentLevel < level; parentLevel++) {
                        const parentLevelCodes = codesByLevel.get(parentLevel) || [];
                        const parentCode = parentLevelCodes.find(p => p.menuId === currentCode.upMenuId);
                        
                        if (parentCode) {
                            if (!parentCode.subMenus) {
                                parentCode.subMenus = [];
                            }
                            parentCode.subMenus.push(currentCode);
                            break;
                        }
                    }
                }
            });
        }

        // displayOrder로 정렬 (재귀적으로)
        const sortByDisplayOrder = (codes: Menus[]) => {
            codes.sort((a, b) => a.displayOrder - b.displayOrder);
            codes.forEach(code => {
                if (code.subMenus && code.subMenus.length > 0) {
                    sortByDisplayOrder(code.subMenus);
                }
            });
        };

        sortByDisplayOrder(rootCodes);
        return rootCodes;
    };

    const fetchMenuData = async () => {
        try {
            const response = await getMenus();
            const treeStructure = buildTreeStructure(response);
            setMenuData(treeStructure);
            setMenuDataOriginal(response);
        } catch (error) {
            console.error('Error fetching menu data:', error);
        }
    };

    useEffect(() => {
        fetchMenuData();
    }, []);

    // 메뉴 선택 시 필드값 설정
    const handleSelectMenu = (code: Menus) => {
        setSelectedMenu(code);

        toggleDropdown(code.menuId);
        setCreateFormData({ ...createFormData, upMenuId: code.menuId.toString() });

        setGetFormData({ ...getFormData, ...code });

        // setUpMenuId(code.upMenuId?.toString() || '');
        // setMenuName(code.menuName);
        // setAccessAuthedFlag(code.accessAuthedFlag as ActiveFlagType);
        // setActiveFlag(code.activeFlag as ActiveFlagType);
        // setMenuId(code.menuId.toString());
        // setDisplayOrder(code.displayOrder.toString());
        // setMenuUrl(code.menuUrl);
        // setContentFlag(code.contentFlag);
        // setContent(code.content || '');
    };

    const handleCreateMenu = async () => {
        if (!selectedMenu) return;
        
        try {
            const payload = {
                upMenuId: parseInt(createFormData.upMenuId),
                menuName: createFormData.menuName,
                accessAuthedFlag: createFormData.accessAuthedFlag,
                activeFlag: createFormData.activeFlag,
                menuUrl: createFormData.menuUrl,
                content: createFormData.content,
            };

            const response = await createMenu(payload);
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
        
        try {
            const payload = {
                menuId: getFormData.menuId,
                upMenuId: getFormData.upMenuId,
                menuName: getFormData.menuName,
                accessAuthedFlag: getFormData.accessAuthedFlag,
                activeFlag: getFormData.activeFlag,
                menuUrl: getFormData.menuUrl,
                content: getFormData.content,
            };

            const response = await updateMenu(payload);
            console.log('Update response:', response);
            fetchMenuData();
        } catch (error) {
            console.error('Error:', error);
        } finally {
            resetData();
        }
    };

    const handleDeleteMenu = async () => {
        try {
            const payload = {
                menuId: getFormData.menuId,
            };

            const response = await deleteMenu(payload);
            console.log('Delete response:', response);
            fetchMenuData();
        } catch (error) {
            console.error('Error:', error);
        } finally {
            resetData();
        }
        setSelectedMenu(null);
    };

    const resetData = () => {
        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsRegisterModalOpen(false);
        setCreateFormData(defaultCreateFormData);
        setGetFormData(defaultGetFormData);
    };

    // 순서 변경 가능한 항목인지 확인
    const isOrderChangeable = (code: Menus, codes: Menus[]) => {
        // codeLevel이 3 이상인지 확인
        if (code.upMenuId < 3) return false;

        // 같은 상위 코드를 가진 항목들 찾기
        const siblings = codes.filter(c => 
            c.upMenuId === code.upMenuId
        );

        // 2개 이상의 형제 항목이 있는지 확인
        return siblings.length >= 2;
    };

    // 같은 레벨의 이전/다음 항목 찾기
    const findSiblings = (code: Menus, codes: Menus[]): { prev: Menus | null; next: Menus | null } => {
        // 같은 상위 코드와 레벨을 가진 항목들 찾기
        const siblings = codes.filter(c => 
            c.upMenuId === code.upMenuId
        );
        
        // displayOrder로 정렬
        siblings.sort((a, b) => a.displayOrder - b.displayOrder);
        
        const currentIndex = siblings.findIndex(c => c.menuId === code.menuId);
        
        return {
            prev: currentIndex > 0 ? siblings[currentIndex - 1] : null,
            next: currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null
        };
    };

    // displayOrder 변경 처리
    const handleUpdateDisplayOrder = async (code: Menus, direction: 'up' | 'down') => {
        const { prev, next } = findSiblings(code, menuData);
        const targetCode = direction === 'up' ? prev : next;

        if (!targetCode) return;

        const request = [
            {
                menuId: code.menuId,
                displayOrder: targetCode.displayOrder,
            },
            {
                menuId: targetCode.menuId,
                displayOrder: code.displayOrder,
            }
        ];

        try {
            await updateMenuDisplayOrder(request);
            fetchMenuData();
        } catch (error) {
            console.error('Error updating display order:', error);
        }
    };

    const renderMenu = (codes: Menus[]) =>
        codes.map((code) => (
            <li key={code.menuId} className="">
                <div
                    className="flex cursor-pointer items-center rounded p-1 hover:bg-gray-200"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleSelectMenu(code);
                    }}
                >
                    {isOrderChangeable(code, menuData) && (
                        <div className="flex mr-2">
                            <button
                                className="text-gray-500 hover:text-gray-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateDisplayOrder(code, 'up');
                                }}
                            >
                                ↑
                            </button>
                            <button
                                className="px-1 text-gray-500 hover:text-gray-700"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateDisplayOrder(code, 'down');
                                }}
                            >
                                ↓
                            </button>
                        </div>
                    )}
                    {code.subMenus && code.subMenus.length > 0 && (
                        <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                            {openSections[code.menuId] ? '-' : '+'}
                        </span>
                    )}
                    <span className={code.activeFlag === 'N' ? 'text-gray-400' : ''}>
                        {code.menuName}
                    </span>
                </div>
                {openSections[code.menuId] && code.subMenus && code.subMenus.length > 0 && (
                    <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                        {renderMenu(code.subMenus)}
                    </ul>
                )}
            </li>
        ));

    return (
        <div className="panel mt-0">
            <>
                <div className="flex h-[calc(100vh-160px)]">
                    <div className="min-w-[300px] w-1/5 border-r border-gray-300 bg-gray-50 py-4 max-h-full overflow-y-auto">
                    <ul className="list-none text-sm">{renderMenu(menuData)}</ul>
                    </div>

                    <div className="flex-1 max-h-full overflow-y-auto">
                        {selectedMenu ? (
                            <div className="flex-1 px-6">
                                
                                <RegisterButton
                                    text="하위 코드 등록"
                                    onClick={() => {setIsRegisterModalOpen(true)}}
                                />

                                <div className="border border-gray-300 p-4">
                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="상위메뉴ID" 
                                            name="upMenuId" 
                                            value={getFormData.upMenuId} 
                                            onChange={(e) => setGetFormData({ ...getFormData, upMenuId: parseInt(e.target.value) })} 
                                            count={false} 
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="메뉴ID" 
                                            name="menuId" 
                                            value={getFormData.menuId} 
                                            readOnly 
                                            count={false} 
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="메뉴명" 
                                            name="menuName" 
                                            value={getFormData.menuName} 
                                            onChange={(e) => setGetFormData({ ...getFormData, menuName: e.target.value })} 
                                            count={false} 
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="표시 순서" 
                                            name="displayOrder" 
                                            value={getFormData.displayOrder} 
                                            onChange={(e) => setGetFormData({ ...getFormData, displayOrder: parseInt(e.target.value) })} 
                                            count={false} 
                                            readOnly
                                        />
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
                                            onChange={(value) => setGetFormData({ ...getFormData, activeFlag: value as ActiveFlagType })}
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
                                            onChange={(value) => setGetFormData({ ...getFormData, accessAuthedFlag: value as ActiveFlagType })}
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input 
                                            label="메뉴URL" 
                                            name="menuUrl" 
                                            value={getFormData.menuUrl || ''} 
                                            onChange={(e) => setGetFormData({ ...getFormData, menuUrl: e.target.value })} 
                                            count={false} 
                                        />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.WebEditor
                                            label="콘텐츠"
                                            name="content"
                                            value={getFormData.content || ''}
                                            site="cnsut"
                                            editorConfig={{
                                                id: 'content',
                                                initData: getFormData.content || '',
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Save Button */}
                                <div className="mt-4 flex justify-end gap-2">
                                    <DeleteFormButton text="삭제" onClick={() => {setIsDeleteModalOpen(true)}} />
                                    <UpdateFormButton text="저장" onClick={() => {setIsUpdateModalOpen(true)}} />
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

                                        <ModalTitle title="하위 코드 등록" />

                                        <div className="pt-4 items-center">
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
                                                value={createFormData.menuName} 
                                                onChange={(e) => setCreateFormData({ ...createFormData, menuName: e.target.value })} 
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
                                                    { label: '비로그인', value: 'N' },
                                                    { label: '로그인', value: 'Y' },
                                                ]}
                                                value={createFormData.accessAuthedFlag as ActiveFlagType}
                                                onChange={(value) => setCreateFormData({ ...createFormData, accessAuthedFlag: value as ActiveFlagType })}
                                            />

                                            <FormField.Input 
                                                label="메뉴URL" 
                                                name="menuUrlForCreate" 
                                                value={createFormData.menuUrl} 
                                                onChange={(e) => setCreateFormData({ ...createFormData, menuUrl: e.target.value })} 
                                                count={false}
                                            />

                                            <FormField.WebEditor 
                                                label="콘텐츠" 
                                                name="contentForCreate" 
                                                value={createFormData.content || ''} 
                                                onChange={(e) => setCreateFormData({ ...createFormData, content: e.target.value })} 
                                                site="cnsut"
                                                editorConfig={{
                                                    id: 'contentForCreate',
                                                    initData: createFormData.content || '',
                                                }}
                                            />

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
                                        </div>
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
