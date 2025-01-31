'use client';
import React, { useState, Fragment, useEffect } from 'react';
import IconX from '@/components/icon/icon-x';
import IconPlus from '@/components/icon/icon-plus';
import IconMinus from '@/components/icon/icon-minus';
import { Dialog, Transition } from '@headlessui/react';
import { ReactSortable } from 'react-sortablejs';
import { useApiPortals } from '@/services/icts';

type HierarchyLevelsProps = {
    setOpenCalssify: (value: boolean) => void;
    techDivId: number;
    onBack: () => void;
    techDivName: string;
};

interface classifyUpdate {
    updateList: updateList[];
    deleteLevelIdList: number[];
}

interface updateList {
    modelId: number;
    upLevelId: number;
    levelId: number;
    tempUpLevelId: number | null;
    tempLevelId: number | null;
    lv: number;
    name: string;
    displayOrder: number;
    isClassification: string;
    children: updateList[];
}

interface LevelDropDownResponse {
    id: number;
    title: string;
    displayOrder: number;
}

type LevelList = {
    [key in '분류' | 'Lv.1' | 'Lv.2' | 'Lv.3' | 'Lv.4' | 'Lv.5']: LevelDropDownResponse[];
}

const HierarchyLevels: React.FC<HierarchyLevelsProps> = ({ setOpenCalssify, techDivId, onBack, techDivName }) => {
    const [isAddBoxModal, setIsAddBoxModal] = useState(false);
    const [selectedLevel, setSelectedLevel] = useState('');
    const [newBoxTitle, setNewBoxTitle] = useState('');
    const { getLevelDropDown } = useApiPortals();
    
    const defaultLevelList: LevelList = {
        '분류': [{'id': techDivId, 'title': techDivName, 'displayOrder': 0}],
        'Lv.1': [],
        'Lv.2': [],
        'Lv.3': [],
        'Lv.4': [],
        'Lv.5': [],
    };
    const [levelResult, setLevelResult] = useState<any>({});
    const [levels, setLevels] = useState<LevelList>(defaultLevelList);
    const [deletedLevelIdList, setDeletedLevelIdList] = useState<number[]>([]);

    const [openLevels, setOpenLevels] = useState<Map<number, LevelDropDownResponse[]>>(new Map());
    const [levelSpaces, setLevelSpaces] = useState<Map<number, number>>(new Map());  // 각 부모 항목별 공간 관리

    const [selectedParentId, setSelectedParentId] = useState<number | ''>('');
    
    // 이전 레벨의 아이템들을 가져오는 함수
    const getPreviousLevelItems = () => {
        const currentLevelNum = parseInt(selectedLevel.replace('Lv.', ''));
        const previousLevel = `Lv.${currentLevelNum - 1}`;
        
        if (currentLevelNum === 1) {
            return levels['분류'];
        }
        
        return levels[previousLevel as keyof LevelList] || [];
    };

    const buildHierarchyData = async (modelId: number, level: number, upLevelId: number | null) => {
        try {
            const response = await getLevelDropDown({
                modelId: modelId,
                lv: level,
                upLevelId: upLevelId,
            });

            let result: updateList[] = [];

            for (const item of response) {
                const newNode: updateList = {
                    modelId: modelId,
                    upLevelId: upLevelId || 0,
                    levelId: item.levelId,
                    tempUpLevelId: null,
                    tempLevelId: null,
                    lv: level + 1,
                    name: item.name,
                    displayOrder: item.displayOrder,
                    isClassification: 'N',
                    children: []
                };

                if (level <= 5) {
                    const childrenData = await buildHierarchyData(modelId, level + 1, item.levelId);
                    if (childrenData.length > 0) {
                        newNode.children = childrenData;
                    } else {
                        newNode.isClassification = 'Y';
                    }
                } else {
                    newNode.isClassification = 'Y';
                }
                
                result.push(newNode);
            }
            
            return result;
        } catch (error) {
            console.error('Failed to build hierarchy:', error);
            return [];
        }
    };

    useEffect(() => {
        const initializeHierarchy = async () => {
            if (techDivId) {
                const hierarchyData = await buildHierarchyData(techDivId, 1, null);
                setLevelResult({
                    [techDivId]: hierarchyData
                });

                // Lv.1 데이터를 초기에 설정
                if (hierarchyData && hierarchyData.length > 0) {
                    const level1Data = hierarchyData.map(item => ({
                        id: item.levelId,
                        title: item.name,
                        displayOrder: item.displayOrder
                    }));
                    
                    setLevels(prev => ({
                        ...prev,
                        'Lv.1': level1Data
                    }));
                }
                
            }
        };
        
        initializeHierarchy();
    }, [techDivId]);


    const addBox = () => {
        if (!selectedParentId || !newBoxTitle.trim()) {
            return;
        }

        const currentLv = parseInt(selectedLevel.replace('Lv.', ''));

        const findMaxDisplayOrder = (data: updateList[], parentId: number | null): number => {
            for (const item of data) {
                if (item.levelId === parentId || item.tempLevelId === parentId) {
                    return item.children.length > 0
                        ? Math.max(...item.children.map(child => child.displayOrder)) + 1
                        : 1;
                }
                if (item.children.length > 0) {
                    const result = findMaxDisplayOrder(item.children, parentId);
                    if (result !== -1) return result;
                }
            }
            return -1;
        };

        const displayOrder = findMaxDisplayOrder(levelResult[techDivId], selectedParentId);

        // 상위 부모 찾기
        const findParent = (data: updateList[]): updateList | null => {
            for (const item of data) {
                if (item.levelId === selectedParentId || item.tempLevelId === selectedParentId) {
                    return item;
                }
                if (item.children.length > 0) {
                    const found = findParent(item.children);
                    if (found) return found;
                }
            }
            return null;
        };

        let newBox: updateList;
        const parentItem = findParent(levelResult[techDivId]);
        const isParentTemp = parentItem?.tempLevelId === selectedParentId;

        if (currentLv === 1) {
            newBox = {
                modelId: techDivId,
                upLevelId: selectedParentId,
                levelId: 0,
                tempUpLevelId: null,
                tempLevelId: Math.floor(Math.random() * 1000000),
                lv: currentLv,
                name: newBoxTitle,
                displayOrder: displayOrder !== -1 ? displayOrder : 1,
                isClassification: 'Y',
                children: []
            };
        } else {
            newBox = {
                modelId: techDivId,
                upLevelId: isParentTemp ? null : selectedParentId,
                levelId: 0,
                tempUpLevelId: isParentTemp ? selectedParentId : null,
                tempLevelId: isParentTemp ? Math.floor(Math.random() * 1000000) : null,
                lv: currentLv,
                name: newBoxTitle,
                displayOrder: displayOrder !== -1 ? displayOrder : 1,
                isClassification: 'Y',
                children: []
            }
        };

        // levels 상태 업데이트
        setLevels((prev) => ({
            ...prev,
            [selectedLevel]: [...prev[selectedLevel as keyof LevelList], {
                id: newBox.tempLevelId!,
                title: newBox.name,
                displayOrder: newBox.displayOrder
            }],
        }));

        // levelResult 업데이트
        const updateLevelResult = (data: updateList[]): updateList[] => {
            return data.map(item => {
                // 임시 ID와 실제 ID 모두 확인
                if (item.levelId === selectedParentId || item.tempLevelId === selectedParentId) {
                    // Lv.1인 경우를 제외하고, selectedParentId가 부모 항목의 tempLevelId와 일치하면 upLevelId = 0으로 설정
                    const updatedUpLevelId = (currentLv !== 1 && item.tempLevelId === selectedParentId) ? 0 : selectedParentId;
                    return {
                        ...item,
                        upLevelId: updatedUpLevelId,
                        children: [...item.children, newBox],
                        isClassification: 'N'
                    };
                }
                if (item.children && item.children.length > 0) {
                    return {
                        ...item,
                        children: updateLevelResult(item.children)
                    };
                }
                return item;
            });
        };

        setLevelResult(prev => {
            const updatedResult = { ...prev };

            if (currentLv === 1) {
                // Lv.1인 경우 최상위 레벨에 직접 추가
                updatedResult[techDivId] = [...updatedResult[techDivId], newBox];
            } else {
                // Lv.2 이상인 경우 부모를 찾아서 자식으로 추가
                updatedResult[techDivId] = updateLevelResult(updatedResult[techDivId]);
            }

            return updatedResult;
        });

        setNewBoxTitle('');
        setSelectedParentId('');
        setIsAddBoxModal(false);
    };

    useEffect(() => {
        console.log(12313123, levelResult);
    }, [levelResult]);

    
    const deleteBox = (level: string, boxId: number) => {
        // levels 상태 업데이트
        setLevels((prev) => ({
            ...prev,
            [level]: prev[level].filter((box) => box.id !== boxId),
        }));

        // levelResult에서 해당 항목 삭제
        const deleteLevelFromResult = (data: updateList[]): updateList[] => {
            return data.filter(item => {
                if (item.levelId === boxId) {
                    // 삭제된 ID를 리스트에 추가
                    setDeletedLevelIdList(prev => [...prev, boxId]);
                    return false;
                }
                if (item.children.length > 0) {
                    item.children = deleteLevelFromResult(item.children);
                }
                return true;
            });
        };

        // levelResult 업데이트
        setLevelResult(prev => ({
            ...prev,
            [techDivId]: deleteLevelFromResult(prev[techDivId])
        }));
    };

    const toggleLevel = (level: string, id: number) => {
        const currentLevelNum = parseInt(level.replace('Lv.', ''));
        const isCurrentlyOpen = openLevels.has(id);
        
        if (isCurrentlyOpen) {
            // 닫을 때
            setOpenLevels(prev => {
                const newMap = new Map(prev);
                newMap.delete(id);
                return newMap;
            });

            // 해당 레벨의 공간 제거
            setLevelSpaces(prev => {
                const newSpaces = new Map(prev);
                newSpaces.delete(id);
                return newSpaces;
            });

            // 하위 레벨 데이터 정리
            switch(currentLevelNum) {
                case 1:
                    setLevels(prev => ({
                        ...prev,
                        'Lv.2': prev['Lv.2'].filter(item => 
                            Array.from(openLevels.keys())
                                .filter(key => key !== id)
                                .some(key => openLevels.get(key)?.some(child => child.id === item.id))
                        ),
                    }));
                    break;
                case 2:
                    setLevels(prev => ({
                        ...prev,
                        'Lv.3': prev['Lv.3'].filter(item => 
                            Array.from(openLevels.keys())
                                .filter(key => key !== id)
                                .some(key => openLevels.get(key)?.some(child => child.id === item.id))
                        ),
                    }));
                    break;
                case 3:
                    setLevels(prev => ({
                        ...prev,
                        'Lv.4': prev['Lv.4'].filter(item => 
                            Array.from(openLevels.keys())
                                .filter(key => key !== id)
                                .some(key => openLevels.get(key)?.some(child => child.id === item.id))
                        ),
                    }));
                    break;
                case 4:
                    setLevels(prev => ({
                        ...prev,
                        'Lv.5': prev['Lv.5'].filter(item => 
                            Array.from(openLevels.keys())
                                .filter(key => key !== id)
                                .some(key => openLevels.get(key)?.some(child => child.id === item.id))
                        )
                    }));
                    break;
            }
        } else {
            // 열 때
            const children = findChildrenRecursively(levelResult[techDivId], id);
            const childrenData = children.map(child => ({
                id: child.levelId,
                title: child.name,
                displayOrder: child.displayOrder
            }));

            // 현재 레벨에서 이미 열려있는 다른 항목들의 위치 확인
            const currentLevelOpenItems = Array.from(levelSpaces.entries())
                .filter(([key]) => {
                    const item = levels[level as keyof LevelList].find(i => i.id === key);
                    return item !== undefined;
                });

            // 새로운 공간의 위치 계산
            const spacePosition = currentLevelOpenItems.length;
            
            setLevelSpaces(prev => {
                const newSpaces = new Map(prev);
                newSpaces.set(id, spacePosition);
                return newSpaces;
            });

            setOpenLevels(prev => {
                const newMap = new Map(prev);
                newMap.set(id, childrenData);
                return newMap;
            });

            // 자식 데이터 설정
            const nextLevel = `Lv.${currentLevelNum + 1}`;
            setLevels(prev => ({
                ...prev,
                [nextLevel]: [...prev[nextLevel as keyof LevelList], ...childrenData]
            }));
        }
    };

    const isLevelOpen = (id: number) => {
        return openLevels.has(id);
    };

    const findChildrenRecursively = (data: updateList[], targetId: number): updateList[] => {
        for (const item of data) {
            if (item.levelId === targetId) {
                return item.children;
            }
            if (item.children.length > 0) {
                const found = findChildrenRecursively(item.children, targetId);
                if (found.length > 0) return found;
            }
        }
        return [];
    };

    return (
        <div className="p-4">
            <div className="flex flex-col">
                {/* 분류 및 레벨들 */}
                <div className="flex items-start space-x-4">
                    <div className="w-[200px]">
                        <div className="mb-2 font-medium text-center">분류</div>
                        <div className="flex flex-col space-y-4">
                            {levels['분류'].map((box) => (
                                <div key={box.id} className="relative">
                                    <div className="border-2 border-gray-300 bg-white px-4 py-2 text-center">
                                        <span className="text-sm truncate block" title={box.title}>
                                            {box.title}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Lv.1 ~ Lv.5 레벨들 */}
                    {['Lv.1', 'Lv.2', 'Lv.3', 'Lv.4', 'Lv.5'].map((level) => (
                        <div key={level} className="w-[200px]">
                            <div className="mb-2 font-medium text-center">{level}</div>
                            <div className="flex flex-col">
                                <div className="min-h-[300px]">
                                    <ReactSortable
                                        list={levels[level as keyof LevelList]}
                                        setList={(newState) => {
                                            setLevels((prev) => ({
                                                ...prev,
                                                [level]: newState,
                                            }));
                                        }}
                                        group={{ 
                                            name: level,
                                            pull: false,
                                            put: false
                                        }}
                                        animation={200}
                                        className="flex flex-col space-y-4"
                                    >
                                        {levels[level as keyof LevelList].map((box) => {
                                            const spacePosition = levelSpaces.get(box.id);
                                            const hasChildren = openLevels.has(box.id);
                                            
                                            return (
                                                <div key={box.id} 
                                                    className="flex flex-col space-y-2"
                                                    style={{
                                                        order: spacePosition !== undefined ? spacePosition : undefined
                                                    }}
                                                >
                                                    <div className="relative border-2 border-gray-300 bg-white px-4 py-2 text-center group">
                                                        <span className="text-sm truncate block px-2" title={box.title}>
                                                            {box.title}
                                                        </span>
                                                        {/* 툴팁 */}
                                                        <div className="absolute z-10 invisible group-hover:visible 
                                                                    bg-gray-800 text-white text-xs rounded py-1 px-2 
                                                                    bottom-full left-1/2 transform -translate-x-1/2 mb-1
                                                                    whitespace-nowrap">
                                                            {box.title}
                                                            {/* 툴팁 화살표 */}
                                                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 
                                                                        border-4 border-transparent border-t-gray-800"></div>
                                                        </div>
                                                        <button
                                                            onClick={() => deleteBox(level, box.id)}
                                                            className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 
                                                                    bg-red-500 rounded-full flex items-center justify-center"
                                                        >
                                                            <IconX className="h-2.5 w-2.5 text-white" />
                                                        </button>
                                                        <button
                                                            onClick={() => toggleLevel(level, box.id)}
                                                            className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 
                                                                    bg-blue-500 rounded-full flex items-center justify-center"
                                                        >
                                                            {isLevelOpen(box.id) ? (
                                                                <IconMinus className="h-2.5 w-2.5 text-white" />
                                                            ) : (
                                                                <IconPlus className="h-2.5 w-2.5 text-white" />
                                                            )}
                                                        </button>
                                                    </div>
                                                    {hasChildren && (
                                                        <div className="flex flex-col space-y-2">
                                                            {Array.from({ length: openLevels.get(box.id)?.length || 0 }).map((_, index) => (
                                                                <div key={index} className="h-[40px]"></div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </ReactSortable>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 새 항목 추가 버튼들을 하단에 고정 */}
                <div className="mt-4 flex space-x-4">
                    <div className="w-[200px]"></div>
                    {['Lv.1', 'Lv.2', 'Lv.3', 'Lv.4', 'Lv.5'].map((level) => (
                        <div key={`add-${level}`} className="w-[200px]">
                            <div
                                onClick={() => {
                                    setSelectedLevel(level);
                                    setIsAddBoxModal(true);
                                }}
                                className="flex h-[40px] cursor-pointer items-center justify-center 
                                        border-2 border-dashed border-gray-300 transition-colors 
                                        hover:border-blue-300"
                            >
                                <span className="text-lg font-light text-blue-500 hover:text-blue-700">+</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-12 flex justify-center gap-4">
                <button className="btn btn-success" onClick={() => setOpenCalssify(false)}>
                    미리보기
                </button>
                <button className="btn btn-primary" onClick={() => onBack()}>
                    최종 적용
                </button>
                <button className="btn btn-dark" onClick={() => onBack()}>
                    이전
                </button>
            </div>

            <Transition appear show={isAddBoxModal} as={Fragment}>
                <Dialog as="div" open={isAddBoxModal} onClose={() => setIsAddBoxModal(false)} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={() => setIsAddBoxModal(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-3 text-lg font-medium dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">{selectedLevel}에 새로운 상자 추가</div>
                                <div className="p-5">
                                    <div className="mb-5">
                                        <label htmlFor="parentLevel" className="mb-1 block font-semibold">
                                            상위 레벨
                                        </label>
                                        <select 
                                            id="parentLevel" 
                                            className="form-select"
                                            value={selectedParentId}
                                            onChange={(e) => setSelectedParentId(Number(e.target.value))}
                                        >
                                            <option value="" hidden={true}>상위 레벨을 선택하세요</option>
                                            {getPreviousLevelItems().map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="mb-5">
                                        <label htmlFor="title" className="mb-1 block font-semibold">
                                            제목
                                        </label>
                                        <input id="title" type="text" className="form-input" value={newBoxTitle} onChange={(e) => setNewBoxTitle(e.target.value)} placeholder="제목을 입력하세요" />
                                    </div>
                                    <div className="flex justify-end">
                                        <button type="button" className="btn btn-outline-danger ltr:mr-2 rtl:ml-2" onClick={() => setIsAddBoxModal(false)}>
                                            취소
                                        </button>
                                        <button type="button" className="btn btn-primary" onClick={addBox}>
                                            추가
                                        </button>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default HierarchyLevels;
