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
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateCmsCodeSchema, UpdateCmsCodeSchema, CreateCmsCodeType, UpdateCmsCodeType } from '@/types/apps/ict-advisory-system/system-admin/schema';
import MenuList from '../../menuManager/menuList';

interface Code {
    codeId: number;
    upCodeId: number | null;
    codeName: string;
    upCodeName: string;
    displayOrder: number;
    activeFlag: string;
    codeLevel: number;
    subCodes?: Code[];
}

const defaultCreateFormData = {
    codeName: '',
    upCodeId: 0,
    upCodeName: '',
    activeFlag: 'Y',
};

type ActiveFlagType = 'Y' | 'N';

export default function TreeMenu() {
    const { getCodes, createCode, updateCode, deleteCode, updateCodeDisplayOrder } = useApiAdvisorySystem();
    const [menuDataOriginal, setMenuDataOriginal] = useState<Code[]>([]);
    const [menuData, setMenuData] = useState<Code[]>([]);
    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [selectedMenu, setSelectedMenu] = useState<Code | null>(null);
    const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null);

    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [createFormData, setCreateFormData] = useState(defaultCreateFormData);

    // 모든 메뉴 여닫기 상태
    const [isAllOpen, setIsAllOpen] = useState(false);

    // 각 필드별 상태 추가
    const [upCodeId, setUpCodeId] = useState<number>(0);
    const [upCodeName, setUpCodeName] = useState<string>('');
    const [codeId, setCodeId] = useState<string>('');
    const [codeName, setCodeName] = useState('');
    const [displayOrder, setDisplayOrder] = useState<string>('');
    const [activeFlag, setActiveFlag] = useState<ActiveFlagType>('Y');

    // 확인 모달 상태
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const {
        handleSubmit: handleMainSubmit,
        formState: { errors: mainErrors },
        setValue: setMainValue,
        reset: resetMainForm,
    } = useForm<CreateCmsCodeType | UpdateCmsCodeType>({
        resolver: zodResolver(selectedMenu ? UpdateCmsCodeSchema : CreateCmsCodeSchema),
        defaultValues: defaultCreateFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const {
        handleSubmit: handleRegisterSubmit,
        formState: { errors: registerErrors },
        setValue: setRegisterValue,
        reset: resetRegisterForm,
    } = useForm<CreateCmsCodeType>({
        resolver: zodResolver(CreateCmsCodeSchema),
        defaultValues: defaultCreateFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onMainSubmit = handleMainSubmit(async (data) => {
        if (selectedMenu) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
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
                const value = createFormData[field as keyof CreateCmsCodeType];
                console.log(`Error in field ${field}:`, value);
            });
        }
    );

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
        // codeLevel 별로 코드 그룹화
        const codesByLevel = new Map<number, Code[]>();

        // 각 레벨별로 코드 분류
        codes.forEach((code) => {
            if (!codesByLevel.has(code.codeLevel)) {
                codesByLevel.set(code.codeLevel, []);
            }
            codesByLevel.get(code.codeLevel)?.push({ ...code, subCodes: [] });
        });

        // 최상위 레벨(1) 코드 가져오기
        const rootCodes = codesByLevel.get(1) || [];

        // 각 레벨에 대해 부모-자식 관계 설정
        for (let level = 2; level <= Math.max(...Array.from(codesByLevel.keys())); level++) {
            const currentLevelCodes = codesByLevel.get(level) || [];

            currentLevelCodes.forEach((currentCode) => {
                if (currentCode.upCodeId) {
                    // 모든 이전 레벨의 코드들 중에서 부모 찾기
                    for (let parentLevel = 1; parentLevel < level; parentLevel++) {
                        const parentLevelCodes = codesByLevel.get(parentLevel) || [];
                        const parentCode = parentLevelCodes.find((p) => p.codeId === currentCode.upCodeId);

                        if (parentCode) {
                            if (!parentCode.subCodes) {
                                parentCode.subCodes = [];
                            }
                            parentCode.subCodes.push(currentCode);
                            break;
                        }
                    }
                }
            });
        }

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
        try {
            const response = await getCodes();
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
        resetMainForm({
            upCodeId: code.codeId,
            codeId: code.codeId,
            codeName: code.codeName,
            activeFlag: code.activeFlag as ActiveFlagType,
        });

        setSelectedMenu(code);
        setUpCodeId(code.upCodeId || 0);
        setUpCodeName(code.upCodeName || '');
        setCodeId(code.codeId.toString());
        setCodeName(code.codeName);
        setDisplayOrder(code.displayOrder.toString());
        setActiveFlag(code.activeFlag as ActiveFlagType);
        toggleDropdown(code.codeId);
        setCreateFormData({ ...createFormData, upCodeId: code.codeId });

        // defaultValues 설정
        setMainValue('upCodeId', code.codeId);
        setMainValue('codeId', code.codeId);
        setMainValue('codeName', code.codeName);
        setMainValue('activeFlag', code.activeFlag as ActiveFlagType);

        setRegisterValue('upCodeId', code.codeId);
        console.log(typeof code.codeId);
        setRegisterValue('activeFlag', code.activeFlag as ActiveFlagType);
    };

    const handleCreateMenu = async () => {
        if (!selectedMenu) return;

        try {
            const payload = {
                upCodeId: createFormData.upCodeId,
                codeName: createFormData.codeName,
                activeFlag: createFormData.activeFlag,
            };

            const response = await createCode(payload);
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
                upCodeId: upCodeId,
                codeName: codeName,
                activeFlag: activeFlag,
                displayOrder: parseInt(displayOrder),
            };

            const response = await updateCode(payload);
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

            const response = await deleteCode(payload);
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
    };

    const handleCloseRegisterModal = () => {
        setIsRegisterModalOpen(false);
        setCreateFormData({ ...createFormData, codeName: '', activeFlag: 'Y' });

        resetRegisterForm({
            upCodeId: 0,
            codeName: '',
            activeFlag: 'Y',
        });
    };
    1;

    // 최하위 항목인지 확인
    // const isLeafNode = (code: Code) => {
    //     return !code.subCodes || code.subCodes.length === 0;
    // };

    // 순서 변경 가능한 항목인지 확인
    // const isOrderChangeable = (code: Code, codes: Code[]) => {
    //     // codeLevel이 3 이상인지 확인
    //     if (code.codeLevel < 3) return false;

    //     // 같은 상위 코드를 가진 항목들 찾기
    //     const siblings = codes.filter((c) => c.upCodeId === code.upCodeId && c.codeLevel === code.codeLevel);

    //     // 2개 이상의 형제 항목이 있는지 확인
    //     return siblings.length >= 2;
    // };

    // 같은 레벨의 이전/다음 항목 찾기
    // const findSiblings = (code: Code, codes: Code[]): { prev: Code | null; next: Code | null } => {
    //     // 같은 상위 코드와 레벨을 가진 항목들 찾기
    //     const siblings = codes.filter((c) => c.upCodeId === code.upCodeId && c.codeLevel === code.codeLevel);

    //     // displayOrder로 정렬
    //     siblings.sort((a, b) => a.displayOrder - b.displayOrder);

    //     const currentIndex = siblings.findIndex((c) => c.codeId === code.codeId);

    //     return {
    //         prev: currentIndex > 0 ? siblings[currentIndex - 1] : null,
    //         next: currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null,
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
    //         },
    //     ];

    //     try {
    //         await updateCodeDisplayOrder(request);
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
            await updateCodeDisplayOrder(request);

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
                                    <form onSubmit={onMainSubmit}>
                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="상위코드ID"
                                                name="upCodeId"
                                                value={upCodeId}
                                                onChange={(e) => {
                                                    setUpCodeId(Number(e.target.value));
                                                    setMainValue('upCodeId', Number(e.target.value));
                                                }}
                                                count={false}
                                                required
                                                readOnly
                                                error={mainErrors.upCodeId?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="상위코드명"
                                                name="upCodeName"
                                                value={upCodeName}
                                                onChange={(e) => {
                                                    setUpCodeName(e.target.value);
                                                }}
                                                count={false}
                                                required
                                                readOnly
                                                // error={mainErrors.upCodeName?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="코드ID"
                                                name="codeId"
                                                value={codeId}
                                                readOnly
                                                count={false}
                                                required
                                                // error={mainErrors.codeId?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input
                                                label="코드명"
                                                name="codeName"
                                                value={codeName}
                                                onChange={(e) => {
                                                    setCodeName(e.target.value);
                                                    setMainValue('codeName', e.target.value);
                                                }}
                                                count={false}
                                                required
                                                error={mainErrors.codeName?.message}
                                            />
                                        </div>

                                        <div className="mb-4 flex items-center">
                                            <FormField.Input label="표시 순서" name="displayOrder" value={displayOrder} count={false} readOnly required />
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
                                                onChange={(value) => {
                                                    setActiveFlag(value as ActiveFlagType);
                                                    setMainValue('activeFlag', value as ActiveFlagType);
                                                }}
                                                required
                                                error={mainErrors.activeFlag?.message}
                                            />
                                        </div>

                                        <div className="mt-4 flex justify-end gap-2">
                                            <DeleteFormButton
                                                text="삭제"
                                                onClick={() => {
                                                    setIsDeleteModalOpen(true);
                                                }}
                                            />
                                            <UpdateFormButton text="저장" type="submit" />
                                        </div>
                                    </form>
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

                                        <ModalTitle title="하위 코드 등록" />

                                        <form onSubmit={onRegisterSubmit}>
                                            <FormField.Input label="상위코드ID" name="upCodeIdForCreate" value={createFormData.upCodeId} count={false} readOnly required />

                                            <FormField.Input
                                                label="코드명"
                                                name="codeNameForCreate"
                                                value={createFormData.codeName}
                                                onChange={(e) => {
                                                    setCreateFormData({ ...createFormData, codeName: e.target.value });
                                                    setRegisterValue('codeName', e.target.value);
                                                }}
                                                count={false}
                                                required
                                                error={registerErrors.codeName?.message}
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

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton type="button" text="목록" onClick={handleCloseRegisterModal} />
                                                <CreateFormButton type="submit" text="등록" />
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
