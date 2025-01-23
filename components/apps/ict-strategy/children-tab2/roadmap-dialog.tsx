import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { useState } from 'react';
import { useApiPortals } from '@/services/icts';
import { TableDataType } from '../standard-structure/makeDataTab2';
import { Dropdown_Field, Dropdown_Type } from '../standard-structure/components-tab2';
import { CreateRoadmapLinkRequest, IctPlanVersionRequest } from '@/types/parameters';
import { KeywordLinkItem } from '@/types/icts/types';
import { set } from 'lodash';
interface RoadmapDialogProps {
    showDialog: boolean;
    setShowDialog: (show: boolean) => void;
    isEdit: boolean;
    selectedRow: KeywordLinkItem | null;
    selectedType: string;
    setSelectedType: (type: string) => void;
    standardItems: Array<{
        id: number;
        title: string;
        pageStart: string;
        pageEnd: string;
    }>;
    setStandardItems: (items: any[]) => void;
    addStandardItem: () => void;
    removeStandardItem: (id: number) => void;
    techdivId: number;
    onSuccess?: () => void;
}

const defaultFormData: CreateRoadmapLinkRequest = {
    techFieldId: 0,
    levelId: null,
    levelId1: null,
    levelId2: null,
    levelId3: null,
    levelId4: null,
    levelId5: null,
    levelId6: null,
    levelId7: null,
    version: null,
    ictDetailId: null,
    targetTechName: '',
    startPage: null,
    endPage: null,
};

const defaultLevelData = {
    1: [null, []],
    2: [null, []],
    3: [null, []],
    4: [null, []],
    5: [null, []],
    6: [null, []],
    7: [null, []],
};

const RoadmapDialog = ({
    showDialog,
    setShowDialog,
    isEdit,
    selectedRow,
    selectedType = '로드맵',
    setSelectedType,
    standardItems,
    setStandardItems,
    addStandardItem,
    removeStandardItem,
    techdivId,
    onSuccess,
}: RoadmapDialogProps) => {
    
    const [typetype, setTypeType] = useState<any>('');
    const [typeNm, setTypeNmType] = useState<any>('');
    const [formData, setFormData] = useState<CreateRoadmapLinkRequest>(defaultFormData);
    const [levels, setLevels] = useState<any>(defaultLevelData);
    const [levelid, setLevelId] = useState<number>(0);
    const [levelid_sub, setLevelIdSub] = useState<number>(0);
    const [ictPlanMasters, setIctPlanMasters] = useState<any>([]);
    const [ictPlanDetails, setIctPlanDetails] = useState<any>([]);
    const [keywordData, setKeywordData] = useState<any>(selectedRow);
    
    const { getIctPlanVersions, getIctPlanDetails, getLevelDropDown, createRoadmapLink } = useApiPortals();
    
    const setLevelData = (levelId: number, data: any[] | null) => {
        if (data) {
            setLevels(prevLevels => ({
                ...prevLevels,
                [levelId]: [prevLevels[levelId][0], data]  // 기존 값 유지하고 새로운 데이터 추가
            }));
        } else {
            setLevels(prevLevels => ({
                ...prevLevels,
                [levelId]: [prevLevels[levelId][0], null]  // 기존 값 유지하고 새로운 데이터 추가
            }));
        }
    };
    
    
    const [fieldtype, setFieldtype] = useState<number>(Number(Dropdown_Field.find(col => col.value === techdivId)?.value));
    const [fieldNm, setFieldNm] = useState<string>(Dropdown_Field.find(col => col.value === techdivId)?.accessor || '');

    const loadGetLevelDropDown = async (levelId: number) => {
        const upLevelId = levels[levelId]?.[0] || null;
        const request = {
            modelId: fieldtype,
            lv: levelId,
            upLevelId: upLevelId
        }
        const response = await getLevelDropDown(request);

        console.log(response)
        console.log(levelId)


        if (response) {
            setLevelData(levelId, response);
        } else {
            setLevelData(levelId, null);
        }
    };

    const loadIctPlanVersions = async () => {
        const request: IctPlanVersionRequest = {
            subCodeNm: typeNm || '',
            techFieldNm: fieldNm || ''
        };
        try {
            const response = await getIctPlanVersions(request);
            setIctPlanMasters(response);
        } catch (error) {
            console.error('Failed to load versions:', error);
        }
    };

    const loadIctPlanDetails = async () => {
        try {
            const response = await getIctPlanDetails({
                ictPlanMasterId: formData.version || 0,
                subCodeNm: typeNm || '',
                techFieldNm: fieldNm || ''
            });
            setIctPlanDetails(response); // Lấy array từ response.content
        } catch (error) {
            console.error('Failed to load keyword links:', error);
        }
    };

    const CreateRoadmapLink = async () => {
        const request = {
            ...formData,
            levelId: levelid_sub
        }
        try {
            const response = await createRoadmapLink(request);
        } catch (error) {
            console.error('Failed to load keyword links:', error);
        }
    };
    
    const handleReplaceLevelId = (levelIdSub: number | null | undefined) => {
        if (levelIdSub && levelIdSub !== 0) {
            setLevelIdSub(levelIdSub);
        }
    };

    const handleCreateAndClose = async () => {
        try {
            await CreateRoadmapLink();
            setShowDialog(false);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('Failed to create roadmap link:', error);
        }
    };

    const handleUpdateAndClose = async () => {
        try {
            await CreateRoadmapLink();
            setShowDialog(false);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.error('Failed to create roadmap link:', error);
        }
    };

    const handleClose = () => {
        setShowDialog(false);
        setStandardItems([]);
        setTypeType('');
        setTypeNmType('');
        setFormData(defaultFormData);
        setLevels(defaultLevelData);
        setLevelId(1);
        setLevelIdSub(0);
        setIctPlanMasters([]);
        setIctPlanDetails([]);
        setKeywordData(null);
        standardItems = [];
        setStandardItems([]);
    }
    
    useEffect(() => {
        if (showDialog && selectedRow && isEdit) {
            console.log("기본시작111111111!!!!!!!!!!!!");
            // 종류 설정
            const selectedType = Dropdown_Type.find(type => type.accessor === selectedRow.subCodeNm);
            setFieldtype(Number(selectedType?.value) || 0);
            setFieldNm(selectedType?.accessor || '');

            setTypeType(Number(selectedType?.value) || 0);
            setTypeNmType(selectedType?.accessor || '');
            console.log("typeNm12311114", selectedType?.accessor)


            // formData 초기화
            setFormData({
                techFieldId: selectedRow.techFieldId || 0,
                levelId: selectedRow.levelId || null,
                levelId1: selectedRow.levelId1 || null,
                levelId2: selectedRow.levelId2 || null,
                levelId3: selectedRow.levelId3 || null,
                levelId4: selectedRow.levelId4 || null,
                levelId5: selectedRow.levelId5 || null,
                levelId6: selectedRow.levelId6 || null,
                levelId7: selectedRow.levelId7 || null,
                version: selectedRow.version || null,
                ictDetailId: selectedRow.ictDetailId || null,
                targetTechName: selectedRow.targetTechName || '',
                startPage: selectedRow.targetTechStartPage || null,
                endPage: selectedRow.targetTechEndPage || null,
            });
            
            
            // levelId1부터 순차적으로 체크하고 설정
            const initializeLevels = async () => {
                setFieldtype(Number(Dropdown_Field.find(col => col.value === techdivId)?.value));
                setFieldNm(Dropdown_Field.find(col => col.value === techdivId)?.accessor || '');

                const newLevels = { ...defaultLevelData };
                
                // 초기 레벨 데이터 설정
                if (selectedRow.techFieldId) {
                    newLevels[1] = [null, []];
                    setLevelId(1);
                }

                setLevels(newLevels);
            };

            initializeLevels();

            // focusedStdItems 설정
            if (selectedRow.focusedStdItems && selectedRow.focusedStdItems.length > 0) {
                const formattedItems = selectedRow.focusedStdItems.map((item, index) => ({
                    id: index + 1,
                    title: item.itemName,
                    pageStart: item.startPage?.toString() || '',
                    pageEnd: item.endPage?.toString() || ''
                }));
                setStandardItems(formattedItems);
            }
        } else {
            setStandardItems([]);
            setTypeType('');
            setTypeNmType('');
            setFormData(defaultFormData);
            setLevels(defaultLevelData);
            setLevelId(0);
            setLevelIdSub(0);
            setIctPlanMasters([]);
            setIctPlanDetails([]);
            setKeywordData(null);
            standardItems = [];
            setStandardItems([]);
            
            setFieldtype(Number(Dropdown_Field.find(col => col.value === techdivId)?.value));
            setFieldNm(Dropdown_Field.find(col => col.value === techdivId)?.accessor || '');
        }

    }, [showDialog, selectedRow, isEdit]);
    
    useEffect(() => {
        if (showDialog) {
            setLevels(defaultLevelData);
            loadGetLevelDropDown(1);
            setFormData(prev => ({
                ...prev,
                techFieldId: fieldtype || 0
            }));        
        }
    }, [typetype]);

    useEffect(() => {
        console.log("levelid", levelid)
        if (levelid) {
            loadGetLevelDropDown(levelid);
        }
    }, [levelid, levelid_sub]);


    useEffect(() => {
        if (typetype) {
            loadIctPlanVersions();
        }
    }, [typetype]);


    useEffect(() => {
        if (formData.version) {
            loadIctPlanDetails();
        }
    }, [formData.version]);

    // 레벨 1 처리 후 레벨 2 처리
    useEffect(() => {
        if (isEdit && selectedRow?.levelId1 && levels[1][1]?.length > 0) {
            setLevels(prev => ({
                ...prev,
                [2]: [selectedRow.levelId1, []],
                [3]: [null, []],
                [4]: [null, []],
                [5]: [null, []]
            }));
            setLevelId(2);
        } else if (levels[1][0]) {
            // 레벨 1이 변경되면 하위 레벨 초기화
            setLevels(prev => ({
                ...prev,
                [2]: [null, []],
                [3]: [null, []],
                [4]: [null, []],
                [5]: [null, []]
            }));
        }
    }, [levels[1][1], levels[1][0]]);

    // 레벨 2 처리 후 레벨 3 처리
    useEffect(() => {
        if (isEdit && selectedRow?.levelId2 && levels[2][1]?.length > 0) {
            setLevels(prev => ({
                ...prev,
                [3]: [selectedRow.levelId2, []],
                [4]: [null, []],
                [5]: [null, []]
            }));
            setLevelId(3);
        } else if (levels[2][0]) {
            // 레벨 2가 변경되면 하위 레벨 초기화
            setLevels(prev => ({
                ...prev,
                [3]: [null, []],
                [4]: [null, []],
                [5]: [null, []]
            }));
        }
    }, [levels[2][1], levels[2][0]]);

    // 레벨 3 처리 후 레벨 4 처리
    useEffect(() => {
        if (isEdit && selectedRow?.levelId3 && levels[3][1]?.length > 0) {
            setLevels(prev => ({
                ...prev,
                [4]: [selectedRow.levelId3, []],
                [5]: [null, []]
            }));
            setLevelId(4);
        } else if (levels[3][0]) {
            // 레벨 3이 변경되면 하위 레벨 초기화
            setLevels(prev => ({
                ...prev,
                [4]: [null, []],
                [5]: [null, []]
            }));
        }
    }, [levels[3][1], levels[3][0]]);

    // 레벨 4 처리 후 레벨 5 처리
    useEffect(() => {
        if (isEdit && selectedRow?.levelId4 && levels[4][1]?.length > 0) {
            setLevels(prev => ({
                ...prev,
                [5]: [selectedRow.levelId4, []]
            }));
            setLevelId(5);
        } else if (levels[4][0]) {
            // 레벨 4가 변경되면 하위 레벨 초기화
            setLevels(prev => ({
                ...prev,
                [5]: [null, []]
            }));
        }
    }, [levels[4][1], levels[4][0]]);

    return (
        <Transition appear show={showDialog} as={Fragment}>
            <Dialog as="div" open={showDialog} onClose={handleClose} className="relative z-50">
                <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                    <div className="fixed inset-0 bg-[black]/60" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center px-4 py-8">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    {isEdit ? '로드맵 전략맵 키워드 연결 상세' : '로드맵 전략맵 키워드 연결 등록'}
                                </div>
                                <div className="p-5">
                                    <form>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="type" className="w-24 shrink-0">
                                                종류
                                            </label>
                                            <select 
                                                id="type" 
                                                className="form-select" 
                                                value={typetype} 
                                                onChange={(e) => {
                                                    const selectedOption = Dropdown_Type.find(option => option.value === Number(e.target.value));
                                                    console.log("selectedOption", selectedOption)
                                                    setTypeType(selectedOption ? selectedOption.value : '');
                                                    setTypeNmType(selectedOption ? selectedOption.accessor : '');
                                                    console.log("typeNm1111", selectedOption?.accessor)
                                                    handleReplaceLevelId(Number(selectedOption?.value));
                                                    setLevelId(1);
                                                    // handleReplaceLevelId(Number(selectedOption?.value));
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        // techFieldId: selectedOption ? Number(selectedOption.value) : 0
                                                    }));
                                                }}
                                                defaultValue=""
                                            >
                                                {Dropdown_Type.map((field, index) => (
                                                    <option key={index} value={field.value} hidden={field.value === ''}>
                                                        {field.accessor}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="type" className="w-24 shrink-0">
                                                분야
                                            </label>
                                            <div
                                                className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md"
                                            >
                                                {Dropdown_Field.find(col => col.value === techdivId)?.accessor || 'N/A'}
                                            </div>

                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.1
                                            </label>
                                            {levels[1][1] && levels[1][1].length > 0 ? (
                                                !isEdit ? (
                                                    <select
                                                        id="level1"
                                                        className="form-select"
                                                        value={levels[2][0] || ''}
                                                        onChange={(e) => {
                                                            const selectedValue = e.target.value;
                                                            setLevels((prevLevels) => ({
                                                                ...prevLevels,
                                                                [2]: [selectedValue, [[]]]
                                                            }));
                                                            handleReplaceLevelId(Number(selectedValue || 0));
                                                            setLevelId(2);
                                                            setFormData(prev => ({
                                                                ...prev,
                                                                levelId1: selectedValue ? Number(selectedValue) : null
                                                            }));
                                                        }}
                                                    >
                                                        <option value="" hidden={true}>선택</option>
                                                        {levels[1][1].map((item: any, index: number) => (
                                                            <option key={index} value={item.levelId}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>   
                                                ) : (
                                                    <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                        {levels[1][1].find((item: any) => item.levelId === Number(levels[2][0]))?.name || ''}
                                                    </div>
                                                )
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.2
                                            </label>
                                            {levels[2][1] && levels[2][1].length > 0 ? (
                                                !isEdit ? (
                                                    <select
                                                        id="level2"
                                                        className="form-select"
                                                        value={levels[3][0] || ''}
                                                        onChange={(e) => {
                                                            const selectedValue = e.target.value;
                                                            setLevels((prevLevels) => ({
                                                                ...prevLevels,
                                                                [3]: [selectedValue, [[]]]
                                                            }));
                                                            handleReplaceLevelId(Number(selectedValue || 0));
                                                            setLevelId(3);
                                                            setFormData(prev => ({
                                                                ...prev,
                                                                levelId2: selectedValue ? Number(selectedValue) : null
                                                            }));
                                                        }}
                                                    >
                                                        <option value="" hidden={true}>선택</option>
                                                        {levels[2][1].map((item: any, index: number) => (
                                                            <option key={index} value={item.levelId}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                        {levels[2][1].find((item: any) => item.levelId === Number(levels[3][0]))?.name || ''}
                                                    </div>
                                                )
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.3
                                            </label>
                                            {levels[3][1] && levels[3][1].length > 0 ? (
                                                !isEdit ? (
                                                    <select
                                                        id="level3"
                                                        className="form-select"
                                                        value={levels[4][0] || ''}
                                                        onChange={(e) => {
                                                            const selectedValue = e.target.value;
                                                            if (selectedValue) {
                                                                setLevels((prevLevels) => ({
                                                                    ...prevLevels,
                                                                    [4]: [selectedValue, [[]]]
                                                                }));
                                                                handleReplaceLevelId(Number(selectedValue || 0));
                                                                setLevelId(4);
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    levelId3: selectedValue ? Number(selectedValue) : null
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="" hidden={true}>선택</option>
                                                        {levels[3][1].map((item: any, index: number) => (
                                                            <option key={index} value={item.levelId}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                        {levels[3][1].find((item: any) => item.levelId === Number(levels[4][0]))?.name || ''}
                                                    </div>
                                                )
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.4
                                            </label>
                                            {levels[4][1] && levels[4][1].length > 0 ? (
                                                !isEdit ? (
                                                    <select
                                                        id="level4"
                                                        className="form-select"
                                                        value={levels[5][0] || ''}
                                                        onChange={(e) => {
                                                            const selectedValue = e.target.value;
                                                            if (selectedValue) {
                                                                setLevels((prevLevels) => ({
                                                                    ...prevLevels,
                                                                    [5]: [selectedValue, [[]]]
                                                                }));
                                                                handleReplaceLevelId(Number(selectedValue || 0));
                                                                setLevelId(5);
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    levelId4: selectedValue ? Number(selectedValue) : null
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="" hidden={true}>선택</option>
                                                        {levels[4][1].map((item: any, index: number) => (
                                                            <option key={index} value={item.levelId}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                        {levels[4][1].find((item: any) => item.levelId === Number(levels[5][0]))?.name || ''}
                                                    </div>
                                                )
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.5
                                            </label>
                                            {levels[5][1] && levels[5][1].length > 0 ? (
                                                !isEdit ? (
                                                    <select
                                                        id="level5"
                                                        className="form-select"
                                                        value={levels[6][0] || ''}
                                                        onChange={(e) => {
                                                            const selectedValue = e.target.value;
                                                            setLevels((prevLevels) => ({
                                                                ...prevLevels,
                                                                [6]: [selectedValue, [[]]]
                                                            }));
                                                            handleReplaceLevelId(Number(selectedValue || 0));
                                                            setLevelId(6);
                                                            setFormData(prev => ({
                                                                ...prev,
                                                                levelId5: selectedValue ? Number(selectedValue) : null
                                                            }));
                                                        }}
                                                    >
                                                        <option value="" hidden={true}>선택</option>
                                                        {levels[5][1].map((item: any, index: number) => (
                                                            <option key={index} value={item.levelId}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                        {levels[5][1].find((item: any) => item.levelId === Number(levels[6][0]))?.name || ''}
                                                    </div>
                                                )
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                버전
                                            </label>
                                            {/* <select
                                                id="version"
                                                className="form-select"
                                                value={formData.version || ''}
                                                onChange={(e) => {
                                                    const selectedValue = e.target.value;
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        version: Number(selectedValue)
                                                    }));
                                                }}
                                            >
                                                <option value="" hidden={true}>선택</option>
                                                {ictPlanMasters.map((item: any, index: number) => (
                                                    <option key={index} value={item.ictPlanMasterId}>
                                                        {item.version}
                                                    </option>
                                                ))}
                                            </select> */}

                                            {ictPlanMasters && ictPlanMasters.length > 0 ? (
                                                <select
                                                    id="version"
                                                    className="form-select"
                                                    value={formData.version || ''}
                                                    onChange={(e) => {
                                                        const selectedValue = e.target.value;
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            version: Number(selectedValue)
                                                        }));
                                                    }}
                                                >
                                                    <option value="" hidden={true}>선택</option>
                                                    {ictPlanMasters.map((item: any, index: number) => (
                                                        <option key={index} value={item.ictPlanMasterId}>
                                                            {item.version}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}

                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                문서검색
                                            </label>
                                            {/* <select
                                                id="ictDetailId"
                                                className="form-select"
                                                value={formData.ictDetailId || ''}
                                                onChange={(e) => {
                                                    const selectedValue = e.target.value;
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        ictDetailId: Number(selectedValue)
                                                    }));
                                                }}
                                            >
                                                <option value="" hidden={true}>선택</option>
                                                {ictPlanDetails.map((item: any, index: number) => (
                                                    <option key={index} value={item.detailId}>
                                                        {item.subCodeNm}
                                                    </option>
                                                ))}
                                            </select> */}

                                            {formData.version && ictPlanDetails && ictPlanDetails.length > 0 ? (
                                                <select
                                                    id="ictDetailId"
                                                    className="form-select"
                                                    value={formData.ictDetailId || ''}
                                                    onChange={(e) => {
                                                        const selectedValue = e.target.value;
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            ictDetailId: Number(selectedValue)
                                                        }));
                                                    }}
                                                >
                                                    <option value="" hidden={true}>선택</option>
                                                    {ictPlanDetails.map((item: any, index: number) => (
                                                        <option key={index} value={item.detailId}>
                                                            {item.subCodeNm}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <div className="font-bold flex-1 h-10 px-4 flex items-center border border-gray-300 bg-gray-100 dark:border-[#253b5c] dark:bg-[#1b2e4b] rounded-md">
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                전략 검색기준 페이지
                                            </label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="시작 페이지" 
                                                value={formData.startPage || ''} 
                                                onChange={(e) => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        startPage: e.target.value ? Number(e.target.value) : null
                                                    }));
                                                }}
                                            />
                                            <div className="text-lg font-bold">~</div>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="종료 페이지" 
                                                value={formData.endPage || ''} 
                                                onChange={(e) => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        endPage: e.target.value ? Number(e.target.value) : null
                                                    }));
                                                }}
                                            />
                                        </div>
                                        
                                        {typeNm === '전략맵' && (
                                            <>
                                                {standardItems.map((item) => (
                                                    <div key={item.id} className="mb-4">
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                                중점 표준화항목명
                                                            </label>
                                                            <div className="flex-1">
                                                                <div className="flex gap-2">
                                                                    <input
                                                                        type="text"
                                                                        className="form-input flex-1"
                                                                        value={item.title}
                                                                        onChange={(e) => {
                                                                            const newItems = standardItems.map((i) => (i.id === item.id ? { ...i, title: e.target.value } : i));
                                                                            setStandardItems(newItems);
                                                                        }}
                                                                        placeholder="예시 중점 항목 1"
                                                                    />
                                                                    <button type="button" className="btn bg-blue-600 px-3 text-white" onClick={addStandardItem}>
                                                                        +
                                                                    </button>
                                                                    {standardItems.length > 1 && (
                                                                        <button type="button" className="btn bg-red-600 px-3 text-white" onClick={() => removeStandardItem(item.id)}>
                                                                            -
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4 mt-2 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                                전략 검색기준페이지
                                                            </label>
                                                            <div className="flex items-center gap-2">
                                                                <input
                                                                    type="text"
                                                                    className="form-input w-20"
                                                                    value={item.pageStart}
                                                                    onChange={(e) => {
                                                                        const newItems = standardItems.map((i) => (i.id === item.id ? { ...i, pageStart: e.target.value } : i));
                                                                        setStandardItems(newItems);
                                                                    }}
                                                                />
                                                                <span>~</span>
                                                                <input
                                                                    type="text"
                                                                    className="form-input w-20"
                                                                    value={item.pageEnd}
                                                                    onChange={(e) => {
                                                                        const newItems = standardItems.map((i) => (i.id === item.id ? { ...i, pageEnd: e.target.value } : i));
                                                                        setStandardItems(newItems);
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </>
                                        )}
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10 ">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                표준화 대상 기술명
                                            </label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="텍스트 입력폼" 
                                                value={formData.targetTechName || ''} 
                                                onChange={(e) => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        targetTechName: e.target.value
                                                    }));
                                                }}
                                            />
                                        </div>
                                        <div className={`mt-8 flex items-center   ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                            {isEdit ? (
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleUpdateAndClose}>
                                                    수정
                                                </button>
                                            ) : (
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleCreateAndClose}>
                                                    등록
                                                </button>
                                            )}
                                            <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                {isEdit ? '목록' : '삭제'}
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
    );
};

export default RoadmapDialog;
