import IconDownMenu from '@/components/icon/icon-down-menu';
import IconMinusMenu from '@/components/icon/icon-minus-menu';
import IconPlusMenu from '@/components/icon/icon-plus-menu';
import IconUpMenu from '@/components/icon/icon-up-menu';
import React, { useCallback, useState } from 'react';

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

    subMenus: User_Menu[];
}

// 통합된 타입을 정의합니다
type Menu = CMS_Menu | User_Menu;

interface MenuItem {
    upMenuId: number | null;
    id: number;
    name: string;
    child: MenuItem[];
}

interface MenuListProps {
    item: MenuItem;
    menuData: MenuItem[];
    isLineTitle: boolean;
    isMainListBackground?: boolean;
    isUpDownButton: boolean;
    depth?: number;
    handleOnclick: (_item: MenuItem) => void;
    handleUpdateDisplayOrder: (menu: MenuItem, direction: 'up' | 'down') => void;
}

const MenuList: React.FC<MenuListProps> = ({ item, menuData, isLineTitle, isMainListBackground = true, depth = 0, handleOnclick, handleUpdateDisplayOrder }) => {
    // 하위 메뉴가 있는지 확인
    const hasChildren = item.child.length > 0;
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleDropdown = useCallback(() => {
        if (hasChildren) {
            setIsOpen((prev) => !prev); // 마지막 뎁스가 아닐 때만 토글 가능
        }
    }, [hasChildren]);

    // 현재 메뉴와 같은 부모를 가진 형제 메뉴 찾기
    const siblings = menuData?.filter((m) => m.upMenuId === item.upMenuId);
    siblings?.sort((a, b) => a.id - b.id);

    return (
        <>
            {/* 메뉴 리스트 아이템 */}
            <div className={`relative flex h-[37px] w-full flex-row text-[#171A1C] ${isMainListBackground ? 'z-10 bg-[#EEF2F7]' : ' bg-white'}`} style={{ marginLeft: depth === 0 ? '0px' : `16px` }}>
                {Array.from({ length: depth }, (_, i) => i).map((value, index) => (
                    <div className={`top-0 h-full -translate-y-1/2 border-l border-dotted border-gray-300  ${index !== 0 ? 'ml-[32px]' : ''}`} key={`${item.id}_${depth}_${index}_left`} />
                ))}

                <div className="ml-[1px] flex w-full cursor-pointer flex-row items-center gap-2 hover:bg-gray-200" onClick={() => handleOnclick(item)}>
                    {/* 뎁스가 0 이상이면 라인 추가 */}
                    {isLineTitle && depth > 0 && <hr className="flex w-[16px] border-dotted" />}

                    {/* + / - 아이콘 */}
                    {hasChildren && (
                        <div className={`z-10 flex flex-row items-center justify-center`} style={{ paddingLeft: depth === 0 ? '8px' : '0px' }}>
                            <div onClick={toggleDropdown}>{isOpen ? <IconMinusMenu /> : <IconPlusMenu />}</div>
                        </div>
                    )}

                    {/* 업/다운 버튼 (뎁스 1부터 보이도록 조정) */}
                    {depth > 0 && (
                        <div className="flex flex-row gap-[2px]">
                            <button
                                onClick={(e) => {
                                    // e.stopPropagation();
                                    handleUpdateDisplayOrder(item, 'up');
                                }}
                            >
                                <IconUpMenu />
                            </button>
                            <button
                                onClick={(e) => {
                                    // e.stopPropagation();
                                    handleUpdateDisplayOrder(item, 'down');
                                }}
                            >
                                <IconDownMenu />
                            </button>
                        </div>
                    )}

                    {/* 메뉴 이름 */}
                    <div>{item.name}</div>
                </div>
            </div>

            {/* 하위 메뉴 렌더링 (재귀 호출) */}
            {isOpen &&
                hasChildren &&
                item.child.map((submenu, index) => (
                    <MenuList
                        key={submenu.id}
                        item={submenu}
                        isLineTitle={true}
                        isMainListBackground={false}
                        isUpDownButton={false}
                        depth={depth + 1}
                        handleOnclick={handleOnclick}
                        handleUpdateDisplayOrder={handleUpdateDisplayOrder}
                        menuData={menuData}
                    />
                ))}
        </>
    );
};

export default MenuList;
