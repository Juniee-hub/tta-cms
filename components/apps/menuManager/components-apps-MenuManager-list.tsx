'use client';

import { useApiPortals } from '@/services/portals';
import { setUpdateStatus } from '@/store/menuSlice';
import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { FormField } from '@/components/common/form/FormField';
import { UpdateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';

interface Menu {
    cmsMenuId: number;
    cmsMenuNmKr: string;
    activeFlag: string;
    displayOrder: number;
    upMenuId: number | null;
    subMenus: Menu[];
}

interface UpdateMenuPayload {
    cmsMenuId: number;
    activeFlag: 'Y' | 'N';
    upMenuId: number;
    cmsMenuNmKr: string;
}
type ActiveFlagType = 'Y' | 'N';

export default function TreeMenu() {
    const dispatch = useDispatch();
    const { postGetMenus, postGetMenuDetails, postUpdateMenu } = useApiPortals();
    const [menuData, setMenuData] = useState<Menu[]>([]);
    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<any>(null);
    const [menuName, setMenuName] = useState('');
    const [parentMenu, setParentMenu] = useState('');
    const [activeFlag, setActiveFlag] = useState<ActiveFlagType>('Y');
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const toggleDropdown = useCallback((section: number) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    }, []);

    const fetchMenuData = async () => {
        try {
            const response = await postGetMenus({});
            if (response && Array.isArray(response)) {
                setMenuData(response);
                const initialOpenSections = response.reduce((acc, menu) => {
                    acc[menu.cmsMenuId] = true;
                    return acc;
                }, {} as Record<number, boolean>);
                setOpenSections(initialOpenSections);
            }
        } catch (error) {
            console.error('Error fetching menu data:', error);
        }
    };

    const handleGetMenu = async (menuId: number) => {
        try {
            const response = await postGetMenuDetails({ cmsMenuId: menuId });
            setSelectedMenu(response);
            setMenuName(response.cmsMenuNmKr);
            setParentMenu(response.upMenuId !== null ? response.upMenuId.toString() : '');
            setActiveFlag(response.activeFlag as ActiveFlagType);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleUpdateMenu = async () => {
        
        setIsUpdateModalOpen(false);

        if (!selectedMenu) return;

        const upMenuId = parseInt(parentMenu);
        if (isNaN(upMenuId)) return;

        try {
            const payload: UpdateMenuPayload = {
                cmsMenuId: selectedMenu.cmsMenuId,
                activeFlag,
                upMenuId,
                cmsMenuNmKr: menuName,
            };

            const response = await postUpdateMenu(payload);
            console.log('Update response:', response);
            dispatch(setUpdateStatus(response));
            fetchMenuData();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        fetchMenuData();
    }, []);

    const renderMenu = (menus: Menu[]) =>
        menus.map((menu) => (
            <li key={menu.cmsMenuId} className="mb-2">
                <div
                    className="flex cursor-pointer items-center rounded p-2 hover:bg-gray-200"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleGetMenu(menu.cmsMenuId);
                        toggleDropdown(menu.cmsMenuId);
                    }}
                >
                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">{openSections[menu.cmsMenuId] ? '-' : '+'}</span>
                    {menu.cmsMenuNmKr}
                </div>
                {openSections[menu.cmsMenuId] && menu.subMenus.length > 0 && <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">{renderMenu(menu.subMenus)}</ul>}
            </li>
        ));

    return (
        <div className="flex h-screen">
            <div className="w-1/6 border-r border-gray-300 bg-gray-50 p-4">
                <ul className="list-none text-sm">{renderMenu(menuData)}</ul>
            </div>

            {menuName ? (
                <div className="flex-1 px-6">
                    <div className="border border-gray-300 p-4">
                        {/* <div className="mb-4 flex items-center">
                            <label className="w-24 font-bold text-gray-800">상위메뉴</label>
                            <input type="text" value={parentMenu} onChange={(e) => setParentMenu(e.target.value)} className="max-w-40 flex-1 rounded border border-gray-300 p-2 focus:outline-none" />
                            <button className="ml-4 rounded bg-primary px-4 py-1 text-white">상위메뉴 변경</button>
                        </div>

                        <div className="mb-4 flex items-center">
                            <label className="w-24 font-bold text-gray-800">메뉴 명</label>
                            <input
                                type="text"
                                value={menuName}
                                readOnly
                                onChange={(e) => setMenuName(e.target.value)}
                                className="flex-1 cursor-not-allowed rounded border border-gray-300 p-2 text-gray-400 focus:outline-none"
                            />
                        </div>

                        <div className="mb-4 flex items-center">
                            <label className="w-24 font-bold text-gray-800">상태메뉴</label>
                            <div className="flex items-center gap-8">
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="status" checked={activeFlag === 'Y'} onChange={(e) => setActiveFlag('Y')} />
                                    활성화
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="status" checked={activeFlag === 'N'} onChange={() => setActiveFlag('N' as ActiveFlagType)} />
                                    비활성화
                                </label>
                            </div>
                        </div>
                        */}

                        <div className="mb-4 flex items-center">
                            <FormField.Input label="상위메뉴" name="parentMenu" value={parentMenu} readOnly={!parentMenu} onChange={(e) => setParentMenu(e.target.value)} count={false} />
                        </div>

                        <div className="mb-4 flex items-center">
                            <FormField.Input label="메뉴 명" name="menuName" value={menuName} readOnly onChange={(e) => setMenuName(e.target.value)} count={false} />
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
                    </div>

                    {/* Save Button */}
                    <div className="mt-4 flex justify-end">
                        <UpdateFormButton disabled={!parentMenu} text="수정" onClick={() => setIsUpdateModalOpen(true)} />
                    </div>
                </div>
            ) : (
                <div className="flex-1 px-6">
                    <div className="flex min-h-48 items-center justify-center border border-gray-300 p-4">
                        <p className="text-lg font-medium">업데이트할 메뉴를 선택해주세요.</p>
                    </div>
                </div>
            )}

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateMenu} type="etc" title="수정 요청 확인" typeText="수정 요청 확인"/>
                
        </div>
    );
}
