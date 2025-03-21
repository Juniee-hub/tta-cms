'use client';

import { useEffect, useState, useCallback, Fragment } from 'react';
import { FormField } from '@/components/common/form/FormField';
import { DeleteFormButton, ListFormButton, UpdateFormButton, CreateFormButton } from '@/components/common/button/form';
import { useApiPortals } from '@/services/icts';
import RegisterButton from '@/components/common/datatable/register-button';
import { Dialog, Transition } from '@headlessui/react';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import CheckModal from '@/components/common/modal/check-modal';
import { GetCodesRequest } from '@/types/parameters';
import MenuList from '../menuManager/menuList';

interface Code {
    codeId: number;
    upCodeId: number | null;
    upCodeName: string | null;
    codeName: string;
    displayOrder: number;
    activeFlag: string;
    codeLevel: string;
    subCodes?: Code[];
}

const defaultCreateFormData = {
    codeName: '',
    upCodeId: '',
    activeFlag: 'Y',
};

type ActiveFlagType = 'Y' | 'N';

export default function CodeManagerICT() {
    const { postGetCodes, postCreateCode, postUpdateCode, postDeleteCode, postUpdateCodeDisplayOrder } = useApiPortals();
    const [menuDataOriginal, setMenuDataOriginal] = useState<Code[]>([]);
    const [menuData, setMenuData] = useState<Code[]>([]);
    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<Code | null>(null);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [createFormData, setCreateFormData] = useState(defaultCreateFormData);
    const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null);

    // 모든 메뉴 여닫기 상태
    const [isAllOpen, setIsAllOpen] = useState(false);

    // 각 필드별 상태 추가
    const [upCodeId, setUpCodeId] = useState<string>('');
    const [upCodeName, setUpCodeName] = useState<string>('');
    const [codeId, setCodeId] = useState<string>('');
    const [codeName, setCodeName] = useState('');
    const [displayOrder, setDisplayOrder] = useState<string>('');
    const [activeFlag, setActiveFlag] = useState<ActiveFlagType>('Y');

    // 확인 모달 상태
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const toggleAll = () => {
        setIsAllOpen((prev) => !prev);
    };

    const toggleDropdown = useCallback((section: number) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    }, []);

    const buildTreeStructure = (codes: Code[]): Code[] => {
        const codeMap: Record<number, Code> = {};
        const rootCodes: Code[] = [];

        // 모든 코드를 map에 저장합니다.
        codes.forEach((code) => {
            codeMap[code.codeId] = { ...code, subCodes: [] };
        });

        // 각 코드를 순회하며 부모 코드에 subCodes로 추가합니다.
        codes.forEach((code) => {
            if (code.upCodeId !== null && codeMap[code.upCodeId]) {
                codeMap[code.upCodeId].subCodes.push(codeMap[code.codeId]);
            } else {
                rootCodes.push(codeMap[code.codeId]);
            }
        });

        // displayOrder로 정렬 (재귀적으로)
        const sortByDisplayOrder = (codes: Code[]) => {
            codes.sort((a, b) => a.displayOrder - b.displayOrder);
            codes.forEach((code) => {
                if (code.subCodes && code.subCodes.length > 0) {
                    sortByDisplayOrder(code.subCodes);
                }
            });
        };

        sortByDisplayOrder(rootCodes);
        return rootCodes;
    };

    const fetchMenuData = async () => {
        const request: GetCodesRequest = {
            codeId: 3,
        };

        try {
            const response = await postGetCodes(request);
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
    const handleSelectMenu = (code: Code) => {
        setSelectedMenu(code);
        setUpCodeId(code.upCodeId?.toString() || '');
        setCodeId(code.codeId.toString());
        setCodeName(code.codeName);
        setDisplayOrder(code.displayOrder.toString());
        setActiveFlag(code.activeFlag as ActiveFlagType);
        toggleDropdown(code.codeId);
        setCreateFormData({ ...createFormData, upCodeId: code.codeId.toString() });
    };

    const handleCreateMenu = async () => {
        if (!selectedMenu) return;

        try {
            const payload = {
                upCodeId: parseInt(createFormData.upCodeId),
                codeNameKr: createFormData.codeName,
                activeFlag: createFormData.activeFlag,
            };

            const response = await postCreateCode(payload);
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
                codeId: parseInt(codeId),
                upCodeId: upCodeId ? parseInt(upCodeId) : 0,
                codeName: codeName,
                activeFlag: activeFlag,
                displayOrder: parseInt(displayOrder),
            };

            const response = await postUpdateCode(payload);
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
                codeId: selectedMenu?.codeId || 0,
            };

            const response = await postDeleteCode(payload);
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
        setCreateFormData({ ...defaultCreateFormData, upCodeId: selectedMenu?.codeId.toString() || createFormData.upCodeId });
    };

    // 최하위 항목인지 확인
    // const isLeafNode = (code: Code) => {
    //     return !code.subCodes || code.subCodes.length === 0;
    // };

    // 순서 변경 가능한 항목인지 확인
    // const isOrderChangeable = (code: Code, codes: Code[]) => {
    //     // 같은 상위 코드를 가진 항목들 찾기
    //     const siblings = codes.filter(c =>
    //         c.upCodeId === code.upCodeId &&
    //         c.codeLevel === code.codeLevel
    //     );

    //     // 2개 이상의 형제 항목이 있는지 확인
    //     if (siblings.length < 2) return false;

    //     // 모든 형제 항목의 displayOrder가 같은지 확인
    //     const allSameDisplayOrder = siblings.every(sibling => sibling.displayOrder === siblings[0].displayOrder);

    //     // displayOrder가 모두 같으면 순서 변경 불가
    //     return !allSameDisplayOrder;
    // };

    // 같은 레벨의 이전/다음 항목 찾기
    // const findSiblings = (code: Code, codes: Code[]): { prev: Code | null; next: Code | null } => {
    //     const siblings = codes.filter(c =>
    //         c.upCodeId === code.upCodeId
    //     );

    //     siblings.sort((a, b) => a.displayOrder - b.displayOrder);

    //     const currentIndex = siblings.findIndex(c => c.codeId === code.codeId);

    //     return {
    //         prev: currentIndex > 0 ? siblings[currentIndex - 1] : null,
    //         next: currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null
    //     };
    // };

    // displayOrder 변경 처리
    // const handleUpdateDisplayOrder = async (code: Code, direction: 'up' | 'down') => {
    //     const { prev, next } = findSiblings(code, menuDataOriginal);
    //     const targetCode = direction === 'up' ? prev : next;

    //     if (!targetCode) return;

    //     const request = [
    //         {
    //             codeId: code.codeId,
    //             displayOrder: targetCode.displayOrder,
    //         },
    //         {
    //             codeId: targetCode.codeId,
    //             displayOrder: code.displayOrder,
    //         }
    //     ];

    //     try {
    //         await postUpdateCodeDisplayOrder(request);
    //         fetchMenuData();
    //     } catch (error) {
    //         console.error('Error updating display order:', error);
    //     }
    // };

    // displayOrder 변경 처리
    const handleUpdateDisplayOrder = async (menuItem: MenuItem, direction: 'up' | 'down') => {
        // codeData 메뉴에서 찾기
        const targetCode = menuDataOriginal.find((m) => m.codeId === menuItem.id);

        const menu = targetCode;
        if (!menu) return;

        try {
            // 같은 부모를 가진 형제 목록 가져오기
            let siblings = menuDataOriginal.filter((m) => m.upCodeId === targetCode.upCodeId);

            if (siblings.length <= 1) return;

            // `displayOrder` 정렬 후 다시 확인
            siblings.sort((a, b) => a.displayOrder - b.displayOrder);

            // 현재 메뉴의 인덱스 찾기
            const currentIndex = siblings.findIndex((m) => m.codeId === targetCode.codeId);
            if (currentIndex === -1) {
                return;
            }

            // 이동할 방향에 따라 대상 메뉴 선택
            const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
            if (targetIndex < 0 || targetIndex >= siblings.length) {
                return;
            }

            const targetMenu = siblings[targetIndex];

            // API 요청 데이터 생성
            const request = [
                { codeId: targetCode.codeId, displayOrder: targetMenu.displayOrder },
                { codeId: targetMenu.codeId, displayOrder: targetCode.displayOrder },
            ];

            // API 호출 - 메뉴 순서 업데이트
            await postUpdateCodeDisplayOrder(request);

            // 데이터 새로고침
            await fetchMenuData();
        } catch (error) {
            console.error('Error updating display order:', error);
        }
    };

    const codeMapper = (_item: Code) => {
        return {
            id: _item.codeId,
            upMenuId: _item.upCodeId,
            name: _item.codeName,
            child: _item.subCodes?.map(codeMapper) || [],
        };
    };

    // 목록 클릭 시, 오른쪽에 정보 띄우는 함수
    const handleOnclick = (_item: any) => {
        // CMS 메뉴에서 찾기
        const targetCode = menuDataOriginal.find((menu) => menu.codeId === _item.id);

        if (targetCode) {
            handleSelectMenu(targetCode);
            setSelectedMenuId(_item.id);
        } else {
            console.log(`메뉴를 찾을 수 없음 (ID: ${_item.id})`);
        }
    };

    const renderMenu = () => {
        const mappedMenuData = menuData.map(codeMapper);

        return (
            <div className="mb-2">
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
                    />
                ))}
            </div>
        );
    };

    // const renderMenu = (codes: Code[]) =>
    //     codes.map((code) => (
    //         <li key={code.codeId} className="">
    //             <div
    //                 className="flex cursor-pointer items-center rounded p-1 hover:bg-gray-200"
    //                 onClick={(e) => {
    //                     e.stopPropagation();
    //                     handleSelectMenu(code);
    //                 }}
    //             >
    //                 {isOrderChangeable(code, menuDataOriginal) && (
    //                     <div className="flex mr-2">
    //                         <button
    //                             className="text-gray-500 hover:text-gray-700"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 handleUpdateDisplayOrder(code, 'up');
    //                             }}
    //                         >
    //                             ↑
    //                         </button>
    //                         <button
    //                             className="px-1 text-gray-500 hover:text-gray-700"
    //                             onClick={(e) => {
    //                                 e.stopPropagation();
    //                                 handleUpdateDisplayOrder(code, 'down');
    //                             }}
    //                         >
    //                             ↓
    //                         </button>
    //                     </div>
    //                 )}
    //                 {code.subCodes && code.subCodes.length > 0 && (
    //                     <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
    //                         {openSections[code.codeId] ? '-' : '+'}
    //                     </span>
    //                 )}
    //                 <span className={code.activeFlag === 'N' ? 'text-gray-400' : ''}>
    //                     {code.codeName}
    //                 </span>
    //             </div>
    //             {openSections[code.codeId] && code.subCodes && code.subCodes.length > 0 && (
    //                 <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
    //                     {renderMenu(code.subCodes)}
    //                 </ul>
    //             )}
    //         </li>
    //     ));

    return (
        <div className="panel mt-0">
            <>
                <div className="flex h-[calc(100vh-160px)]">
                    <div className="w-[440px] border-r border-gray-300 py-6 pl-1 pr-6">
                        <div className="flex items-center justify-end py-2">
                            <button onClick={toggleAll} className="rounded bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300">
                                {isAllOpen ? '전체 접기' : '전체 펼치기'}
                            </button>
                        </div>
                        <div className="h-full overflow-hidden overflow-y-auto">
                            <ul className="list-none text-sm">{renderMenu(menuData)}</ul>
                        </div>
                    </div>

                    <div className="max-h-full flex-1 overflow-y-auto">
                        {selectedMenu ? (
                            <div className="flex-1 px-6">
                                <RegisterButton
                                    text="하위 코드 등록"
                                    onClick={() => {
                                        setIsRegisterModalOpen(true);
                                    }}
                                    className="mb-4 flex items-center justify-end"
                                />

                                <div className="border border-gray-300 p-4">
                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="상위코드ID" name="upCodeId" value={upCodeId} onChange={(e) => setUpCodeId(e.target.value)} count={false} readOnly={true} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="상위코드명" name="upCodeName" value={upCodeName} onChange={(e) => setUpCodeName(e.target.value)} count={false} readOnly={true} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="코드ID" name="codeId" value={codeId} readOnly count={false} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="코드명" name="codeName" value={codeName} onChange={(e) => setCodeName(e.target.value)} count={false} />
                                    </div>

                                    <div className="mb-4 flex items-center">
                                        <FormField.Input label="표시 순서" name="displayOrder" value={displayOrder} onChange={(e) => setDisplayOrder(e.target.value)} count={false} readOnly />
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
                                <div className="mt-4 flex justify-end gap-2">
                                    <DeleteFormButton
                                        text="삭제"
                                        onClick={() => {
                                            setIsDeleteModalOpen(true);
                                        }}
                                    />
                                    <UpdateFormButton
                                        text="저장"
                                        onClick={() => {
                                            setIsUpdateModalOpen(true);
                                        }}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 px-6">
                                <div className="flex min-h-48 items-center justify-center border border-gray-300 p-4">
                                    <p className="text-lg font-medium">업데이트할 코드를 선택해주세요.</p>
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

                                        <div className="items-center pt-4">
                                            <FormField.Input label="상위코드ID" name="upCodeIdForCreate" value={createFormData.upCodeId} count={false} readOnly />

                                            <FormField.Input
                                                label="코드명"
                                                name="codeNameForCreate"
                                                value={createFormData.codeName}
                                                onChange={(e) => setCreateFormData({ ...createFormData, codeName: e.target.value })}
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

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton type="button" text="목록" onClick={() => {}} />
                                                <CreateFormButton
                                                    type="button"
                                                    text="등록"
                                                    onClick={() => {
                                                        setIsCreateModalOpen(true);
                                                    }}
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
