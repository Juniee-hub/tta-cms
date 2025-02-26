'use client';
import React, { useState, Fragment, useEffect } from 'react';
import IconX from '@/components/icon/icon-x';
import IconPlus from '@/components/icon/icon-plus';
import IconMinus from '@/components/icon/icon-minus';
import { Dialog, Transition } from '@headlessui/react';
import { useApiPortals } from '@/services/icts';
import { ClassificationLevelsResponse } from '@/types/icts/types';
import { getClassificationLevelsRequest, updateClassificationRequest } from '@/types/parameters';
import { IconArrowDown, IconArrowUp } from '@tabler/icons-react';
import { z } from 'zod';
import { ClassificationLevelsResponseSchema } from '@/types/apps/ict-strategy/standard-structure/components-tab2/classify-setting/schema';

type HierarchyLevelsProps = {
    setOpenCalssify: (value: boolean) => void;
    modelId: number;
    onBack: () => void;
    techDivName: string;
};

interface ClassificationLevelsResponseWithChildren extends ClassificationLevelsResponse {
    children: ClassificationLevelsResponseWithChildren[];
}

const DefaultCell = {
    modelId: 0,
    upLevelId: 0,
    levelId: 0,
    lv: 0,
    name: '',
    displayOrder: 0,
    isClassification: "N",
    haveChildren: false
}

const HierarchyLevels: React.FC<HierarchyLevelsProps> = ({ setOpenCalssify, modelId, onBack, techDivName }) => {
    const { getClassificationLevels, updateClassification } = useApiPortals();
    
    const MAX_LEVELS = 7;
    const [classificationLevels, setClassificationLevels] = useState<ClassificationLevelsResponse[]>([]);
    const [classificationLevelsWithChildren, setClassificationLevelsWithChildren] = useState<ClassificationLevelsResponseWithChildren[]>([]);
    const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCell, setSelectedCell] = useState(DefaultCell);
    const [totalLevels, setTotalLevels] = useState(0);
    const [isAddItemModal, setIsAddItemModal] = useState(false);
    const [selectedAddLevel, setSelectedAddLevel] = useState<number | null>(null);
    const [selectedParentId, setSelectedParentId] = useState<number | null>(null);
    const [newItemName, setNewItemName] = useState('');
    const [newItemIsClassification, setNewItemIsClassification] = useState<'Y' | 'N'>('N');
    const [lastDisplayOrder, setLastDisplayOrder] = useState(0);
    const [deleteList, setDeleteList] = useState<number[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
                //console.log('error132: ', formattedErrors);
            }
            return false;
        }
    };

    const getClassificationLevelsData = async () => {
        const request: getClassificationLevelsRequest = {
            modelId: modelId,
        }

        try {
            const response = await getClassificationLevels(request);
            buildHierarchy(response);
            setClassificationLevels(response);

            const maxLevel = findMaxLevel(response);
            setTotalLevels(maxLevel);
            
        } catch (error) {
            console.error(error);
        }
    }

    const findMaxLevel = (response: ClassificationLevelsResponse[]) => {
        let maxLevel = 0;
        response.forEach(item => {
            if (item && item.lv > 0) {
                maxLevel = Math.max(maxLevel, item.lv);
            }
        });
        return maxLevel;
    }

    const handleUpdateClassification = async () => {
        // 하위 항목이 있는 경우 isClassification을 'N'으로 설정하고
        // 임시 ID를 null로 변경하는 함수
        const processItems = (items: ClassificationLevelsResponseWithChildren[]): any[] => {
            return items.map(item => {
                const processedItem = { ...item };
                
                // 임시 ID 체크 (Date.now()로 생성된 ID인 경우)
                if (String(item.levelId).length === 13) { // Date.now()는 13자리 숫자
                    processedItem.levelId = null;
                }
                
                // 상위 레벨 ID도 같은 방식으로 체크
                if (String(item.upLevelId).length === 13) {
                    processedItem.upLevelId = null;
                }

                // 하위 항목이 있으면 isClassification을 'N'으로 설정
                if (item.children.length > 0) {
                    processedItem.isClassification = 'N';
                    processedItem.children = processItems(item.children);
                }

                return processedItem;
            });
        };

        const processedList = processItems(classificationLevelsWithChildren);

        const request: updateClassificationRequest = {
            updateList: processedList,
            deleteLevelList: deleteList
        }

        try {
            const response = await updateClassification(request);
        } catch (error) {
            console.error(error);
        }

        setOpenCalssify(false);
        setDeleteList([]);
        setClassificationLevelsWithChildren([]);
        setClassificationLevels([]);
        setSelectedCell(DefaultCell);
    }

    const handleDeleteItem = (item: ClassificationLevelsResponseWithChildren) => {
        const collectDeleteIds = (item: ClassificationLevelsResponseWithChildren): number[] => {
            let ids = [item.levelId];
            item.children.forEach(child => {
                ids = [...ids, ...collectDeleteIds(child)];
            });
            return ids;
        };

        const idsToDelete = collectDeleteIds(item);
        setDeleteList(prev => [...prev, ...idsToDelete]);

        setClassificationLevels(prev => 
            prev.filter(level => !idsToDelete.includes(level.levelId))
        );

        setClassificationLevelsWithChildren(prev => {
            const removeItem = (items: ClassificationLevelsResponseWithChildren[]): ClassificationLevelsResponseWithChildren[] => {
                return items.filter(level => {
                    if (level.levelId === item.levelId) return false;
                    level.children = removeItem(level.children);
                    return true;
                });
            };
            return removeItem(prev);
        });
    };

    useEffect(() => {
        getClassificationLevelsData();
    }, []);

    const buildHierarchy = (levels: ClassificationLevelsResponse[]) => {
        const levelMap = new Map<number, ClassificationLevelsResponseWithChildren>();
        const rootLevels: ClassificationLevelsResponseWithChildren[] = [];
    
        levels.forEach(level => {
            levelMap.set(level.levelId!, { ...level, children: [] });
        });
    
        levels.forEach(level => {
            if (level.upLevelId !== null) {
                const parent = levelMap.get(level.upLevelId);
                if (parent) {
                    parent.children.push(levelMap.get(level.levelId!)!);
                }
            } else {
                rootLevels.push(levelMap.get(level.levelId!)!);
            }
        });

        console.log('rootLevels', rootLevels);
        setClassificationLevelsWithChildren(rootLevels);
    };
    
    const toggleNode = (levelId: number) => {
        const newExpanded = new Set(expandedNodes);
        
        if (newExpanded.has(levelId)) {
            // 닫을 때: 현재 노드와 모든 하위 노드를 제거
            const removeDescendants = (currentId: number) => {
                newExpanded.delete(currentId);
                const childNodes = classificationLevels.filter(item => item.upLevelId === currentId);
                childNodes.forEach(child => {
                    removeDescendants(child.levelId);
                });
            };
            removeDescendants(levelId);
        } else {
            // 열 때: 현재 노드만 추가하고 이전에 열려있던 하위 노드들은 모두 제거
            const removeAllDescendants = (currentId: number) => {
                const descendants = classificationLevels.filter(item => {
                    let parent = item;
                    while (parent && parent.upLevelId !== null) {
                        if (parent.upLevelId === currentId) return true;
                        const nextParent = classificationLevels.find(p => p.levelId === parent.upLevelId);
                        if (!nextParent) break;
                        parent = nextParent;
                    }
                    return false;
                });
                descendants.forEach(desc => newExpanded.delete(desc.levelId));
            };
            
            removeAllDescendants(levelId);
            newExpanded.add(levelId);
        }
        
        setExpandedNodes(newExpanded);
    };

    const handleCellClick = (item: ClassificationLevelsResponseWithChildren, level: number) => {
        const hasChildren = classificationLevels.some(level => level.upLevelId === item.levelId);
        setSelectedCell({
            modelId: item.modelId,
            upLevelId: item.upLevelId ?? 0,
            levelId: item.levelId,
            lv: item.lv,
            name: item.name,
            displayOrder: item.displayOrder,
            isClassification: hasChildren ? "N" : "Y",
            haveChildren: hasChildren
        });
        setIsModalOpen(true);
    };

    const handleAddLevel = () => {
        if (totalLevels < MAX_LEVELS) {
            setTotalLevels(prev => prev + 1);
        }
    };

    const handleAddItem = (level: number) => {
        setSelectedAddLevel(level);
        setIsAddItemModal(true);
    };

    const getPreviousLevelItems = () => {
        if (selectedAddLevel === null) {
            return [];
        }
        
        if (selectedAddLevel === 1) {
            return [{'id': modelId, 'title': techDivName}];
        } else {
            const previousLevel = selectedAddLevel - 1;

            // 이전 레벨에서 열려있는 항목만 필터링
            const getVisibleItems = (items: ClassificationLevelsResponseWithChildren[]): ClassificationLevelsResponseWithChildren[] => {
                let visibleItems: ClassificationLevelsResponseWithChildren[] = [];
                
                items.forEach(item => {
                    visibleItems.push(item);
                    if (expandedNodes.has(item.levelId) && item.children.length > 0) {
                        visibleItems = [...visibleItems, ...getVisibleItems(item.children)];
                    }
                });
                
                return visibleItems;
            };

            const visibleItems = getVisibleItems(classificationLevelsWithChildren);
            
            return visibleItems
                .filter(item => item.lv === previousLevel)
                .map(item => ({
                    id: item.levelId,
                    title: item.name
                }));
        }
    };

    useEffect(() => {
        if (selectedAddLevel === 1) {
            const lastdisplayOrder = classificationLevels
                .filter(item => item.lv === 1)
                .sort((a, b) => a.displayOrder - b.displayOrder)
                .pop()?.displayOrder;
            
            if (lastdisplayOrder) {
                setLastDisplayOrder(lastdisplayOrder + 1);
            }
        }
    }, [selectedAddLevel, classificationLevels]);

    const handleRemoveLevel = (levelId: number) => {
        console.log('levelId', levelId);
        setClassificationLevelsWithChildren(prevLevels => {
            const removeChildren = (levels: ClassificationLevelsResponseWithChildren[], id: number): ClassificationLevelsResponseWithChildren[] => {
                return levels.filter(level => {
                    if (level.lv === id) {
                        return false;
                    }
                    level.children = removeChildren(level.children, id);
                    return true;
                });
            };
            return removeChildren(prevLevels, levelId);
        });
        setTotalLevels(prev => prev - 1);
    };

    const addNewItem = async () => {
        const newItem: ClassificationLevelsResponseWithChildren = {
            modelId: modelId,
            levelId: Date.now(),
            name: newItemName,
            lv: selectedAddLevel?selectedAddLevel:1,
            upLevelId: selectedAddLevel === 1 ? null : selectedParentId?selectedParentId:0,
            children: [],
            displayOrder: lastDisplayOrder,
            isClassification: 'N'
        };

        const newItemWithId: ClassificationLevelsResponse = {
            modelId: modelId,
            levelId: newItem.levelId,
            name: newItem.name,
            lv: newItem.lv,
            upLevelId: selectedAddLevel === 1 ? null : selectedParentId?selectedParentId:0,
            displayOrder: newItem.displayOrder,
            isClassification: "N" as "Y" | "N"
        };

        const isValid = validateForm(ClassificationLevelsResponseSchema, newItem);
        if (!isValid) return;

        if (selectedAddLevel === 1) {
            // Level 1인 경우 최상위 레벨에 추가
            setClassificationLevelsWithChildren(prev => [...prev, newItem]);
            setClassificationLevels(prev => [...prev, newItemWithId]);
        } else {
            // 상위 레벨의 children으로 추가
            setClassificationLevels(prev => [...prev, newItemWithId]);
            setClassificationLevelsWithChildren(prev => {
                const addToChildren = (items: ClassificationLevelsResponseWithChildren[]): ClassificationLevelsResponseWithChildren[] => {
                    return items.map(item => {
                        if (item.levelId === selectedParentId) {
                            setExpandedNodes(prev => new Set([...prev, item.levelId]));
                            return {
                                ...item,
                                children: [...item.children, newItem]
                            };
                        }
                        if (item.children.length > 0) {
                            return {
                                ...item,
                                children: addToChildren(item.children)
                            };
                        }
                        return item;
                    });
                };
                return addToChildren(prev);
            });
        }

        setNewItemName('');
        setNewItemIsClassification('N');
        setIsAddItemModal(false);
        setSelectedParentId(null);
    };

    const handleUpdateCell = () => {
        setClassificationLevelsWithChildren(prev => {
            const updateInChildren = (items: ClassificationLevelsResponseWithChildren[]): ClassificationLevelsResponseWithChildren[] => {
                return items.map(item => {
                    if (item.levelId === selectedCell.levelId) {
                        return {
                            ...item,
                            name: selectedCell.name,
                            isClassification: selectedCell.isClassification as "Y" | "N"
                        };
                    }
                    if (item.children.length > 0) {
                        return {
                            ...item,
                            children: updateInChildren(item.children)
                        };
                    }
                    return item;
                });
            };
            return updateInChildren(prev);
        });

        setClassificationLevels(prev => 
            prev.map(item => 
                item.levelId === selectedCell.levelId 
                    ? { ...item, name: selectedCell.name, isClassification: selectedCell.isClassification as "Y" | "N" }
                    : item
            )
        );

        setIsModalOpen(false);
    };

    const [movedItemId, setMovedItemId] = useState<string | null>(null);

    const moveItemUp = (item: ClassificationLevelsResponseWithChildren) => {
        const moveItem = (array: ClassificationLevelsResponseWithChildren[], itemId: string): boolean => {
            for (let i = 0; i < array.length; i++) {
                const child = array[i];
                if (child.levelId.toString() === itemId) {
                    if (i === 0) return false;
                    const temp = array[i];
                    array[i] = array[i - 1];
                    array[i - 1] = temp;
                    setMovedItemId(item.levelId.toString());
                    setTimeout(() => setMovedItemId(null), 1000); // Reset after 1 second
                    return true;
                }
                if (child.children.length > 0) {
                    if (moveItem(child.children, itemId)) return true;
                }
            }
            return false;
        };
        moveItem(classificationLevelsWithChildren, item.levelId.toString()!);
        setClassificationLevelsWithChildren([...classificationLevelsWithChildren]);
    };
    
    const moveItemDown = (item: ClassificationLevelsResponseWithChildren) => {
        const moveItem = (array: ClassificationLevelsResponseWithChildren[], itemId: string): boolean => {
            for (let i = 0; i < array.length; i++) {
                const child = array[i];
                if (child.levelId.toString() === itemId) {
                    if (i === array.length - 1) return false;
                    const temp = array[i];
                    array[i] = array[i + 1];
                    array[i + 1] = temp;
                    setMovedItemId(item.levelId.toString());
                    setTimeout(() => setMovedItemId(null), 1000); // Reset after 1 second
                    return true;
                }
                if (child.children.length > 0) {
                    if (moveItem(child.children, itemId)) return true;
                }
            }
            return false;
        };
        moveItem(classificationLevelsWithChildren, item.levelId.toString()!);
        setClassificationLevelsWithChildren([...classificationLevelsWithChildren]);
    };
    

    const renderTreeTable = () => {
        const renderRow = (item: ClassificationLevelsResponseWithChildren, level: number = 0, parentExpanded: boolean = true) => {
            const rows: JSX.Element[] = [];
            const isMoved = movedItemId === item.levelId.toString();
            if (parentExpanded) {
                const currentRow = (
                    <tr key={item.levelId} className="border-b">
                        {Array.from({ length: totalLevels }, (_, index) => (
                            <td 
                                key={index} 
                                className={`p-2 w-[${100/totalLevels}%] text-center ${index === level ? 'bg-gray-50' : ''}`}
                            >
                                {index === level && (
                                    <div className={`border-b flex items-center justify-center px-3 py-1 mx-2 rounded-full bg-white border ${isMoved ? 'bg-yellow-100' : ''}`}>
                                            <div className="flex items-center">
                                            <button
                                                onClick={() => moveItemUp(item)}
                                                className="ml-2 p-1 hover:bg-gray-100 rounded"
                                                title="Move Up"
                                            >
                                                <IconArrowUp className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => moveItemDown(item)}
                                                className="ml-2 p-1 hover:bg-gray-100 rounded"
                                                title="Move Down"
                                            >
                                                <IconArrowDown className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="flex-1 px-2 py-1 cursor-pointer">
                                            <span 
                                                className="truncate cursor-pointer hover:bg-gray-200"
                                                onClick={() => handleCellClick(item, level)}
                                            >
                                                {item.name}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <button
                                                onClick={() => handleDeleteItem(item)}
                                                className="ml-2 p-1 hover:bg-red-100 rounded text-red-500"
                                                title="항목 삭제"
                                            >
                                                <IconX className="w-4 h-4" />
                                            </button>
                                            {item.children.length > 0 && (
                                                <button
                                                    onClick={() => toggleNode(item.levelId!)}
                                                    className="ml-2 p-1 hover:bg-gray-100 rounded"
                                                >
                                                    {expandedNodes.has(item.levelId!) ? <IconMinus /> : <IconPlus />}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </td>
                        ))}
                    </tr>
                );
    
                rows.push(currentRow);
    
                if (expandedNodes.has(item.levelId!) && item.children.length > 0) {
                    item.children.forEach(child => {
                        rows.push(...renderRow(child, level + 1, true));
                    });
                }
            }
    
            return rows;
        };
    
        return (
            <div className="overflow-x-auto">
                <div className="mb-4 flex justify-end items-center">
                    <div className="flex gap-2">
                        <button
                            onClick={handleAddLevel}
                            className={`px-4 py-2 text-white rounded-md flex items-center ${
                                totalLevels >= MAX_LEVELS 
                                ? 'bg-blue-300 cursor-not-allowed' 
                                : 'bg-blue-500 hover:bg-blue-600'
                            }`}
                            disabled={totalLevels >= MAX_LEVELS}
                        >
                            <IconPlus className="w-4 h-4 mr-1" />
                            레벨 추가 (현재: {totalLevels})
                        </button>
                        <button
                            onClick={() => handleRemoveLevel(totalLevels)}
                            className={`px-4 py-2 text-white rounded-md flex items-center ${
                                totalLevels <= 1 
                                ? 'bg-red-300 cursor-not-allowed' 
                                : 'bg-red-500 hover:bg-red-600'
                            }`}
                            disabled={totalLevels <= 1}
                        >
                            <IconMinus className="w-4 h-4 mr-1" />
                            레벨 제거 (현재: {totalLevels})
                        </button>
                    </div>
                </div>
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100">
                            {Array.from({ length: totalLevels }, (_, index) => (
                                <th 
                                    key={index} 
                                    className={`p-2 text-center border-b relative`}
                                    style={{ width: `${100/totalLevels}%` }}
                                >
                                    Level {index + 1}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {classificationLevelsWithChildren.map(item => renderRow(item, 0, true))}
                        <tr>
                            {Array.from({ length: totalLevels }, (_, index) => (
                                <td 
                                    key={index} 
                                    className="p-2 text-center"
                                    style={{ width: `${100/totalLevels}%` }}
                                >
                                    <button
                                        onClick={() => handleAddItem(index + 1)}
                                        className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center mx-auto"
                                    >
                                        <IconPlus className="w-4 h-4 mr-1" />
                                        항목 추가
                                    </button>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="p-4">
            {renderTreeTable()}

            <div className="mt-6 flex justify-center gap-4">
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleUpdateClassification}
                >
                    수정
                </button>
                <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={onBack}
                >
                    목록
                </button>
            </div>

            <Transition appear show={isModalOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => setIsModalOpen(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black bg-opacity-25" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        항목 수정 : {selectedCell.name}
                                    </div>
                                    <div className="p-5 sm:p-8">
                                        <form>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-5">
                                                <label className="w-24 shrink-0 sm:w-32">
                                                    항목 이름
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-input"
                                                    value={selectedCell.name}
                                                    onChange={(e) => setSelectedCell({ ...selectedCell, name: e.target.value })}
                                                />
                                            </div>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-5">
                                                <label className="w-24 shrink-0 sm:w-32">
                                                    분류 항목 여부
                                                </label>
                                                <div>
                                                    <div className="flex gap-5">
                                                        <label className={`flex items-center ${selectedCell.haveChildren ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type="radio"
                                                                name="classification"
                                                                value="Y"
                                                                checked={selectedCell.isClassification === 'Y'}
                                                                onChange={(e) => setSelectedCell({ ...selectedCell, isClassification: e.target.value as "Y" | "N" })}
                                                                className="mr-2"
                                                                disabled={selectedCell.haveChildren}
                                                            />
                                                            예
                                                        </label>
                                                        <label className={`flex items-center ${selectedCell.haveChildren ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type="radio"
                                                                name="classification"
                                                                value="N"
                                                                checked={selectedCell.isClassification === 'N' || selectedCell.haveChildren}
                                                                onChange={(e) => setSelectedCell({ ...selectedCell, isClassification: e.target.value as "Y" | "N" })}
                                                                className="mr-2"
                                                                disabled={selectedCell.haveChildren}
                                                                />
                                                            아니오
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                            {selectedCell.haveChildren ? (
                                                <div className="text-red-500 text-sm text-center">* 하위 항목이 있는 경우는 분류 항목으로 설정될 수 없습니다.</div>
                                            ) : null}
                                            <div className="mt-8 flex justify-end gap-4">
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={handleUpdateCell}
                                                >
                                                    수정
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger"
                                                    onClick={() => setIsModalOpen(false)}
                                                >
                                                    취소
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={isAddItemModal} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => setIsAddItemModal(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black bg-opacity-25" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setIsAddItemModal(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        Level {selectedAddLevel !== null ? selectedAddLevel : ''} 항목 추가
                                    </div>
                                    <div className="p-5 sm:p-8">
                                        <form>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-5">
                                                <label htmlFor="parentLevel" className="w-24 shrink-0 sm:w-32">
                                                    상위 레벨
                                                </label>
                                                <div className='flex flex-col items-start w-full'>
                                                <select 
                                                    id="parentLevel" 
                                                    className={`form-select ${errors.upLevelId?'border !border-red-500':""}`}
                                                    value={selectedParentId ?? ''}
                                                    onChange={(e) => setSelectedParentId(Number(e.target.value))}
                                                >
                                                    <option value="" hidden={true}>상위 레벨을 선택하세요</option>
                                                    {getPreviousLevelItems().map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.title}
                                                        </option>
                                                    ))}
                                                </select>      
                                                {errors.upLevelId && <span className="mt-1 text-sm justify-start text-red-500">{errors.upLevelId}</span>}
                                                </div>

                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-5">
                                                <label className="w-24 shrink-0 sm:w-32">항목 이름</label>
                                                <div className='flex flex-col items-start w-full'>
                                                <input
                                                    type="text"
                                                    className={`form-input ${errors.name?'border !border-red-500':""}`}
                                                    placeholder="새 항목 이름 입력"
                                                    value={newItemName}
                                                    onChange={(e) => setNewItemName(e.target.value)}
                                                />
                                                {errors.name && <span className="mt-1 text-sm justify-start text-red-500">{errors.name}</span>}
                                                </div>
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-5">
                                                <label className="w-24 shrink-0 sm:w-32">
                                                    분류 항목 여부
                                                </label>
                                                <div>
                                                    <div className="flex gap-5">
                                                        <label className={`flex items-center ${selectedCell.haveChildren ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type="radio"
                                                                name="classification"
                                                                value="Y"
                                                                checked={newItemIsClassification === 'Y'}
                                                                onChange={(e) => setNewItemIsClassification(e.target.value as "Y" | "N")}
                                                                className="mr-2"
                                                            />
                                                            예
                                                        </label>
                                                        <label className={`flex items-center ${selectedCell.haveChildren ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type="radio"
                                                                name="classification"
                                                                value="N"
                                                                checked={newItemIsClassification === 'N'}
                                                                onChange={(e) => setNewItemIsClassification(e.target.value as "Y" | "N")}
                                                                className="mr-2"
                                                                />
                                                            아니오
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-8 flex justify-end gap-4">
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={addNewItem}
                                                >
                                                    저장
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger"
                                                    onClick={() => setIsAddItemModal(false)}
                                                >
                                                    취소
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default HierarchyLevels;

