import IconDownMenu from '@/components/icon/icon-down-menu';
import IconMinusMenu from '@/components/icon/icon-minus-menu';
import IconPlusMenu from '@/components/icon/icon-plus-menu';
import IconUpMenu from '@/components/icon/icon-up-menu';
import React, { useCallback, useEffect, useState } from 'react';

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
    isAllOpen: boolean;
    selectedMenuId: number | null;
    verticalViews: boolean[];
    isLastChild: boolean;
}

const MenuList: React.FC<MenuListProps> = ({
    item,
    selectedMenuId,
    menuData,
    isLineTitle,
    isMainListBackground = true,
    depth = 0,
    handleOnclick,
    handleUpdateDisplayOrder,
    isAllOpen,
    verticalViews = [],
    isLastChild,
}) => {
    // 하위 메뉴가 있는지 확인
    const hasChildren = item.child.length > 0;
    const [isOpen, setIsOpen] = useState<boolean>(false);

    useEffect(() => {
        setIsOpen(isAllOpen);
    }, [isAllOpen]);

    const toggleDropdown = useCallback(() => {
        if (hasChildren) {
            setIsOpen((prev) => !prev); // 마지막 뎁스가 아닐 때만 토글 가능
        }
    }, [hasChildren]);

    // 현재 메뉴와 같은 부모를 가진 형제 메뉴 찾기 => 마지막
    const siblings = menuData?.filter((m) => m.upMenuId === item.upMenuId);
    siblings?.sort((a, b) => a.id - b.id);

    const isSelected = selectedMenuId === item.id;

    function validateVertical() {
        if (isLastChild) {
            return [...verticalViews.slice(0, depth - 1), false, true];
        }
        return [...verticalViews, true];
    }

    return (
        <>
            {/* 메뉴 리스트 아이템 */}
            <div className={`relative flex h-[40px] w-full flex-row text-[#171A1C] ${isMainListBackground ? 'z-10 bg-[#EEF2F7]' : ' bg-white'}`} style={{ marginLeft: depth === 0 ? '0px' : `16px` }}>
                {/* 세로줄 */}
                {verticalViews.map((value, index) => (
                    <div
                        className={`top-0 h-full -translate-y-1/2 border-l border-dotted border-gray-300 ${index !== 0 ? 'ml-[32px]' : ''} 
                        ${value ? '' : 'opacity-0'}
                        `}
                        key={`${item.id}_${depth}_${index}_left`}
                    />
                ))}
                <div className={`flex w-full cursor-pointer flex-row items-center`} onClick={() => handleOnclick(item)}>
                    {/* 뎁스가 0 이상이면 라인 추가 */}
                    {isLineTitle && depth > 0 && <hr className={`flex w-[16px] border-dotted  ${isSelected ? ' ' : ''}`} />}
                    {/* + / - 아이콘 */}
                    <div className={`z-10 flex h-full w-full flex-row items-center pl-2 ${isSelected ? 'right-4 bg-[#EEF2F7]' : ''} hover:bg-gray-200 `}>
                        {hasChildren && (
                            <div className={`flex flex-row items-center justify-center`} style={{ marginRight: depth === 0 ? '0px' : '8px' }}>
                                <div onClick={toggleDropdown}>{isOpen ? <IconMinusMenu /> : <IconPlusMenu />}</div>
                            </div>
                        )}
                        {/* 업/다운 버튼 (뎁스 1부터 제공) */}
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
                        <div className="ml-2 mr-7 break-keep">{item.name}</div>
                    </div>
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
                        isAllOpen={isAllOpen}
                        selectedMenuId={selectedMenuId}
                        verticalViews={validateVertical()}
                        isLastChild={item.child.length - 1 === index}
                    />
                ))}
        </>
    );
};

export default MenuList;
