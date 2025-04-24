import { Fragment, useCallback, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { useState } from 'react';
import { useApiPortals } from '@/services/icts';
import { TableDataType } from '../standard-structure/makeDataTab2';
import { Dropdown_Field, Dropdown_Type } from '../standard-structure/components-tab2';
import { CreateRoadmapLinkRequest, IctPlanVersionRequest } from '@/types/parameters';
import { KeywordLinkItem } from '@/types/icts/types';
import { set } from 'lodash';
import { UpdateFormButton, CreateFormButton, ListFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { RequiredSet } from '@/components/common/form/FormField';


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
    // removeStandardItem: (id: number) => void;
    techdivId: number;
    modelId: number;
    onSuccess?: () => void;
}

interface FormData extends CreateRoadmapLinkRequest, KeywordLinkItem {
    isCustomInput: boolean;
    customInputValue: string;
}

const defaultFormData: FormData = {
    // CreateRoadmapLinkRequest 필드
    rowNum: 0,
    techFieldId: 0,
    levelId: null,
    levelId1: null,
    levelId2: null,
    levelId3: null,
    levelId4: null,
    levelId5: null,
    levelId6: null,
    levelId7: null,
    version: 0,
    ictDetailId: null,
    targetTechName: '',
    startPage: null,
    endPage: null,

    // KeywordLinkItem 필드
    keywordLinkId: 0,
    subCodeId: 0,
    subCodeNm: '',
    techFieldNm: '',
    levelIdNm: null,
    levelId1Nm: null,
    levelId2Nm: null,
    levelId3Nm: null,
    levelId4Nm: null,
    levelId5Nm: null,
    levelId6Nm: null,
    levelId7Nm: null,
    ictDetailTitle: '',
    targetTechStartPage: null,
    targetTechEndPage: null,
    focusedStdItems: [],
    isCustomInput: false,
    customInputValue: '',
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
    // removeStandardItem,
    techdivId,
    modelId,
    onSuccess,
}: RoadmapDialogProps) => {
    const [typetype, setTypeType] = useState<any>('');
    const [typeNm, setTypeNmType] = useState<string>('');
    const [formData, setFormData] = useState<FormData>(defaultFormData);
    const [levels, setLevels] = useState<any>(defaultLevelData);
    const [levelid, setLevelId] = useState<number>(0);
    const [levelid_sub, setLevelIdSub] = useState<number>(0);
    const [ictPlanMasters, setIctPlanMasters] = useState<any>([]);
    const [ictPlanDetails, setIctPlanDetails] = useState<any>([]);
    const [keywordData, setKeywordData] = useState<any>(selectedRow);
    const [deleteFocusedStdItemIds, setDeleteFocusedStdItemIds] = useState<number[]>([]);
    const [errors, setErrors] = useState<any>({});

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);



    const { getIctPlanVersions, getIctPlanDetails, getLevelDropDown, createRoadmapLink, updateRoadmapKeywordLink, createStrategyLink, updateStrategyKeywordLink } = useApiPortals();

    const setLevelData = (levelId: number, data: any[] | null) => {
        if (data) {
            setLevels((prevLevels) => ({
                ...prevLevels,
                [levelId]: [prevLevels[levelId][0], data], // 기존 값 유지하고 새로운 데이터 추가
            }));
        } else {
            setLevels((prevLevels) => ({
                ...prevLevels,
                [levelId]: [prevLevels[levelId][0], null], // 기존 값 유지하고 새로운 데이터 추가
            }));
        }
    };

    const [fieldtype, setFieldtype] = useState<number>(Number(Dropdown_Field.find((col) => col.value === techdivId)?.value));
    const [fieldNm, setFieldNm] = useState<string>(Dropdown_Field.find((col) => col.value === techdivId)?.accessor || '');

    const loadGetLevelDropDown = async (levelId: number) => {
        const upLevelId = levels[levelId]?.[0] || null;
        const request = {
            modelId: modelId,
            lv: levelId,
            upLevelId: upLevelId,
        };
        const response = await getLevelDropDown(request);

        console.log(response);
        console.log(levelId);

        if (response) {
            setLevelData(levelId, response);
        } else {
            setLevelData(levelId, null);
        }
    };

    const loadIctPlanVersions = async (typeName = typeNm) => {
        const request: IctPlanVersionRequest = {
            subCodeNm: typeName || '',
            techFieldNm: fieldNm || '',
        };
        try {
            const response = await getIctPlanVersions(request);
            setIctPlanMasters(response);
        } catch (error) {
            console.log('Failed to load versions:', error);
        }
    };

    const loadIctPlanDetails = async () => {
        const ictPlanMasterId = ictPlanMasters.find((item) => item.version === formData.version)?.ictPlanMasterId || 0;
        if (!typeNm) return
        if (!ictPlanMasterId) return

        try {
            const response = await getIctPlanDetails({
                ictPlanMasterId: ictPlanMasterId || 0,
                subCodeNm: typeNm || '',
                techFieldNm: fieldNm || '',
            });
            setIctPlanDetails(response);
        } catch (error) {
            console.log('Failed to load keyword links:', error);
        }
    };

    const CreateRoadmapLink = async () => {
        const request = {
            ...formData,
            levelId: levelid_sub,
        };
        try {
            // 입력값 검증
            if (!await validateCreate(request)) {
                return false;
            }
           
            const response = await createRoadmapLink(request);
            return true;
        } catch (error) {
            console.log('Failed to load keyword links:', error);
            return false;
        }
    };

    const validateCreate= useCallback(async (data:any) => {
        const newErrors: Record<string, string> = {};
        
        // 필수 필드 검증
        if (!isEdit) {
            if(typetype < 1) {
                newErrors.typetype = '종류를 선택해주세요.';
            }
            
            if (!data.levelId1 || data.levelId1 < 1) {
                newErrors.levelId1 = 'Lv.1을 선택해주세요.';
            }

           
            
            if (!data.targetTechName || data.targetTechName.trim() === '') {
                newErrors.targetTechName = '표준화대상기술명을 입력해주세요.';
            } else if (data.targetTechName.length > 200) {
                newErrors.targetTechName = '표준화대상기술명은 최대 200자입니다.';
            }

            if (!data.version || data.version < 1) {
                newErrors.version = '버전을 선택해주세요.';
            }

            if (data.version && ictPlanDetails && ictPlanDetails.length > 0 && !data.ictDetailId) {
                newErrors.ictDetailId = '문서를 선택해주세요.';
            }
        }

        // 전략맵인 경우 항목 검증
        if (typetype === 163 && standardItems) {
            let hasStandardItemsError = false;
            standardItems.forEach((item, index) => {
                if (!item.title || item.title.trim() === '') {
                    newErrors[`standardItem_${index}_title`] = '중점 표준화 항목명을 입력해주세요.';
                    hasStandardItemsError = true;
                }
                
                if (!item.pageStart || item.pageStart.trim() === '') {
                    newErrors[`standardItem_${index}_pageStart`] = '시작 페이지를 입력해주세요.';
                    hasStandardItemsError = true;
                } else if (isNaN(Number(item.pageStart))) {
                    newErrors[`standardItem_${index}_pageStart`] = '숫자만 입력 가능합니다.';
                    hasStandardItemsError = true;
                }
                
                if (!item.pageEnd || item.pageEnd.trim() === '') {
                    newErrors[`standardItem_${index}_pageEnd`] = '종료 페이지를 입력해주세요.';
                    hasStandardItemsError = true;
                } else if (isNaN(Number(item.pageEnd))) {
                    newErrors[`standardItem_${index}_pageEnd`] = '숫자만 입력 가능합니다.';
                    hasStandardItemsError = true;
                }
                
                if (Number(item.pageStart) > Number(item.pageEnd)) {
                    newErrors[`standardItem_${index}_pageRange`] = '시작 페이지는 종료 페이지보다 작아야 합니다.';
                    hasStandardItemsError = true;
                }
            });
            
            if (hasStandardItemsError) {
                newErrors.standardItems = '중점 표준화 항목의 값을 확인해주세요.';
            }
        }
        
        // 로드맵인 경우 페이지 검증
        if (typetype === 162) {
           
            if (!data.startPage) {
                newErrors.startPage = '시작 페이지를 입력해주세요.';
            } else if (isNaN(Number(data.startPage))) {
                newErrors.startPage = '숫자만 입력 가능합니다.';
            }
            
            if (!data.endPage) {
                newErrors.endPage = '종료 페이지를 입력해주세요.';
            } else if (isNaN(Number(data.endPage))) {
                newErrors.endPage = '숫자만 입력 가능합니다.';
            }
            
            if (data.startPage && data.endPage && Number(data.startPage) > Number(data.endPage)) {
                newErrors.pageRange = '시작 페이지는 종료 페이지보다 작아야 합니다.';
            }
        }
        console.log(newErrors);
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [formData, standardItems, levels,typetype]);

    const CreateStrategyLinkValidate = async () => {
        const request = {
            keywordLinkId: formData.keywordLinkId,
            techFieldId: fieldtype,
            version: formData.version,
            ictDetailId: typeof formData.ictDetailId === 'string' ? Number(formData.ictDetailId) : formData.ictDetailId ? formData.ictDetailId : 1,
            targetTechName: formData.targetTechName,
            startPage: formData.startPage,
            endPage: formData.endPage,
            levelId: levelid_sub,
            levelId1: formData.levelId1,
            levelId2: formData.levelId2,
            levelId3: formData.levelId3,
            levelId4: formData.levelId4,
            levelId5: formData.levelId5,
            levelId6: formData.levelId6,
            levelId7: formData.levelId7,
            focusedStdItems: standardItems.map((item) => ({
                itemName: item.title,
                startPage: Number(item.pageStart),
                endPage: Number(item.pageEnd),
            })),
        };

        try {
            
            // 입력값 검증
            if (!await validateCreate(request)) {
                return false;
            }
            
            const response = await createStrategyLink(request);
            return true;    
        } catch (error) {
            console.log(request)
            console.log('Failed to create strategy link:', error);
            return false;
        }
    };

    const handleReplaceLevelId = (levelIdSub: number | null | undefined) => {
        if (levelIdSub && levelIdSub !== 0) {
            setLevelIdSub(levelIdSub);
        }
    };

    const handleCreateRoamdmapAndClose = async () => {
        setIsCreateModalOpen(false);
        try {

            if(await CreateRoadmapLink()){
                setShowDialog(false);
                if (onSuccess) {
                    onSuccess();
                }
                handleClose();
            } else {
                // 검증 실패 시 모달은 닫지만 다이얼로그는 유지하여 사용자가 오류를 수정할 수 있게 함
                // 오류는 이미 setErrors를 통해 설정되었음
            }
        } catch (error) {
            console.log('Failed to create roadmap link:', error);
        }
    };

    const handleCheckValid = async () => {
        const request = {
            ...formData,
            levelId: levelid_sub,
        };

        if (!await validateCreate(request)) {
            return false;
        }

        if (!isEdit) {
            setIsCreateModalOpen(true);
        } else {
            setIsUpdateModalOpen(true);
        }
    };

    const handleUpdateRoadmapAndClose = async () => {
        setIsUpdateModalOpen(false);
        const request = {
            keywordLinkId: formData.keywordLinkId,
            techFieldId: fieldtype,
            version: formData.version,
            ictDetailId: formData.ictDetailId,
            targetTechName: formData.targetTechName,
            startPage: formData.startPage,
            endPage: formData.endPage,
        };

        try {
            await updateRoadmapKeywordLink(request);
            setShowDialog(false);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.log('Failed to create roadmap link:', error);
        }
        handleClose();
    };

    const handleCreateStrategyAndClose = async () => {
        setIsCreateModalOpen(false);
        try {
            if(await CreateStrategyLinkValidate()){
                setShowDialog(false);
                if (onSuccess) {
                    onSuccess();
                }
                handleClose();
            } else {
                // 검증 실패 시 모달은 닫지만 다이얼로그는 유지하여 사용자가 오류를 수정할 수 있게 함
                // 오류는 이미 setErrors를 통해 설정되었음
            }
        } catch (error) {
            console.log('Failed to create strategy link:', error);
        }
    };

    const handleUpdateStrategyAndClose = async () => {
        setIsUpdateModalOpen(false);
        const request = {
            keywordLinkId: formData.keywordLinkId,
            techFieldId: fieldtype,
            version: formData.version,
            ictDetailId: typeof formData.ictDetailId === 'string' ? Number(formData.ictDetailId) : formData.ictDetailId ? formData.ictDetailId : 1,
            targetTechName: formData.targetTechName,
            startPage: formData.startPage,
            endPage: formData.endPage,
            focusedStdItems: standardItems.map((item) => ({
                itemName: item.title,
                startPage: Number(item.pageStart),
                endPage: Number(item.pageEnd),
                focusedStdItemId: typeof item.id === 'number' ? item.id : undefined,
            })),
            deleteFocusedStdItemIds: deleteFocusedStdItemIds,
        };

        try {
            await updateStrategyKeywordLink(request);
            setShowDialog(false);
            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            console.log('Failed to create roadmap link:', error);
        }

        handleClose();
    };

    const handleClose = () => {
        setDeleteFocusedStdItemIds([]);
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
        setErrors({});
    };

    useEffect(() => {
        if (showDialog && selectedRow && isEdit) {
            // 기존 데이터 설정
            setFormData({
                ...selectedRow,
                startPage: selectedRow.targetTechStartPage,
                endPage: selectedRow.targetTechEndPage,
                isCustomInput: false,
                customInputValue: '',
            });

            // focusedStdItems가 있는 경우 standardItems 설정
            if (selectedRow.focusedStdItems && selectedRow.focusedStdItems.length > 0) {
                const items = selectedRow.focusedStdItems.map((item, index) => ({
                    id: item.focusedStdItemId || Date.now() + index,
                    title: item.itemName,
                    pageStart: item.startPage.toString(),
                    pageEnd: item.endPage.toString(),
                }));
                setStandardItems(items);
            }
            setTypeType(Number(selectedRow.subCodeId) || 0);
            setTypeNmType(selectedRow.subCodeNm || '');
            loadIctPlanVersions(selectedRow.subCodeNm)
            loadIctPlanDetails()
        } else {
            setFormData(defaultFormData);
            setStandardItems([]);
            setTypeType('');
            setTypeNmType('');
            setLevels(defaultLevelData);
            setLevelId(0);
            setLevelIdSub(0);
            setIctPlanMasters([]);
            setIctPlanDetails([]);
            setKeywordData(null);
            standardItems = [];
            setStandardItems([]);

            setFieldtype(Number(Dropdown_Field.find((col) => col.value === techdivId)?.value));
            setFieldNm(Dropdown_Field.find((col) => col.value === techdivId)?.accessor || '');
        }
    }, [showDialog, selectedRow, isEdit]);

    useEffect(() => {
        if (showDialog && !isEdit) {
            setFormData(defaultFormData);
            setIctPlanMasters([]);
            setIctPlanDetails([]);
            setLevels(defaultLevelData);
            loadGetLevelDropDown(1);
            setFormData((prev) => ({
                ...prev,
                techFieldId: fieldtype || 0,
            }));
        }
    }, [typetype]);

    useEffect(() => {
        console.log('levelid', levelid);
        if (levelid) {
            loadGetLevelDropDown(levelid);
        }
    }, [levelid, levelid_sub]);

    useEffect(() => {
        if (typetype && !isEdit) {
            loadIctPlanVersions();
        }
    }, [typetype]);

    useEffect(() => {
        if (formData.version) {
            loadIctPlanDetails();
        }
    }, [formData.version]);

    // Update the level 1 useEffect
    useEffect(() => {
        if (isEdit && selectedRow?.levelId1 && levels[1][1]?.length > 0) {
            setLevels((prev) => ({
                ...prev,
                [2]: [selectedRow.levelId1, []],
                [3]: [null, []],
                [4]: [null, []],
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
            setLevelId(2);
        } else if (levels[1][0]) {
            // 레벨 1이 변경되면 하위 레벨 초기화
            setLevels((prev) => ({
                ...prev,
                [2]: [null, []],
                [3]: [null, []],
                [4]: [null, []],
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
        }
    }, [levels[1][1], levels[1][0]]);

    // Update the level 2 useEffect
    useEffect(() => {
        if (isEdit && selectedRow?.levelId2 && levels[2][1]?.length > 0) {
            setLevels((prev) => ({
                ...prev,
                [3]: [selectedRow.levelId2, []],
                [4]: [null, []],
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
            setLevelId(3);
        } else if (levels[2][0]) {
            // 레벨 2가 변경되면 하위 레벨 초기화
            setLevels((prev) => ({
                ...prev,
                [3]: [null, []],
                [4]: [null, []],
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
        }
    }, [levels[2][1], levels[2][0]]);

    // Update the level 3 useEffect
    useEffect(() => {
        if (isEdit && selectedRow?.levelId3 && levels[3][1]?.length > 0) {
            setLevels((prev) => ({
                ...prev,
                [4]: [selectedRow.levelId3, []],
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
            setLevelId(4);
        } else if (levels[3][0]) {
            // 레벨 3이 변경되면 하위 레벨 초기화
            setLevels((prev) => ({
                ...prev,
                [4]: [null, []],
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
        }
    }, [levels[3][1], levels[3][0]]);

    // Update the level 4 useEffect
    useEffect(() => {
        if (isEdit && selectedRow?.levelId4 && levels[4][1]?.length > 0) {
            setLevels((prev) => ({
                ...prev,
                [5]: [selectedRow.levelId4, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
            setLevelId(5);
        } else if (levels[4][0]) {
            // 레벨 4가 변경되면 하위 레벨 초기화
            setLevels((prev) => ({
                ...prev,
                [5]: [null, []],
                [6]: [null, []],
                [7]: [null, []],
            }));
        }
    }, [levels[4][1], levels[4][0]]);

    // Add level 5 useEffect
    useEffect(() => {
        if (isEdit && selectedRow?.levelId5 && levels[5][1]?.length > 0) {
            setLevels((prev) => ({
                ...prev,
                [6]: [selectedRow.levelId5, []],
                [7]: [null, []],
            }));
            setLevelId(6);
        } else if (levels[5][0]) {
            // 레벨 5가 변경되면 하위 레벨 초기화
            setLevels((prev) => ({
                ...prev,
                [6]: [null, []],
                [7]: [null, []],
            }));
        }
    }, [levels[5][1], levels[5][0]]);

    // Add level 6 useEffect
    useEffect(() => {
        if (isEdit && selectedRow?.levelId6 && levels[6][1]?.length > 0) {
            setLevels((prev) => ({
                ...prev,
                [7]: [selectedRow.levelId6, []],
            }));
            setLevelId(7);
        } else if (levels[6][0]) {
            // 레벨 6이 변경되면 하위 레벨 초기화
            setLevels((prev) => ({
                ...prev,
                [7]: [null, []],
            }));
        }
    }, [levels[6][1], levels[6][0]]);

    // Add level 7 useEffect for consistency
    useEffect(() => {
        // Level 7 is the last level, so no need to set next level
        // Just handle it for consistency
        if (isEdit && selectedRow?.levelId7 && levels[7][1]?.length > 0) {
            handleReplaceLevelId(Number(selectedRow.levelId7));
        } 
    }, [levels[7][1], levels[7][0]]);

    // typeNm이 변경될 때 초기 상태를 설정하는 useEffect 추가
    useEffect(() => {
        if (typeNm === '전략맵' && standardItems.length === 0) {
            setStandardItems([
                {
                    title: '',
                    pageStart: '',
                    pageEnd: '',
                },
            ]);
        }
    }, [typeNm]);

    const removeStandardItem = (id: number) => {
        // 삭제하려는 항목이 기존 데이터의 focusedStdItems에 있는지 확인
        const itemToRemove = selectedRow?.focusedStdItems?.find((item) => item.focusedStdItemId === id);

        if (itemToRemove) {
            // 기존 항목이면 deleteFocusedStdItemIds에 추가
            setDeleteFocusedStdItemIds((prev) => [...prev, itemToRemove.focusedStdItemId]);
        }

        // 항목 삭제
        setStandardItems(standardItems.filter((item) => item.id !== id));
    };

    return (
        <>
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleClose} />
                                    <ModalTitle title={isEdit ? '로드맵/전략맵 키워드 연결 수정' : '로드맵/전략맵 키워드 연결 등록'} />

                                    <div className="">
                                        <form>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="type" className="w-24 shrink-0 font-medium">
                                                    분야
                                                </label>
                                                <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4 dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                    {Dropdown_Field.find((col) => col.value === techdivId)?.accessor || 'N/A'}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="type" className="w-24 shrink-0 font-medium">
                                                    종류
                                                    {!isEdit && RequiredSet.RequiredMark()}
                                                </label>
                                                {!isEdit ? (
                                                    <div className="flex flex-col w-full">
                                                    <select
                                                        id="type"
                                                        className={`form-select ${errors.typetype ? 'border-red-500' : ''}`}
                                                        value={typetype}
                                                        onChange={(e) => {
                                                            const selectedOption = Dropdown_Type.find((option) => option.value === Number(e.target.value));
                                                            setTypeType(selectedOption ? selectedOption.value : '');
                                                            console.log('selectedOption', selectedOption);
                                                            setTypeNmType(selectedOption ? selectedOption.accessor : '');
                                                            handleReplaceLevelId(Number(selectedOption?.value));
                                                            setLevelId(1);
                                                            // handleReplaceLevelId(Number(selectedOption?.value));
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                // techFieldId: selectedOption ? Number(selectedOption.value) : 0
                                                            }));
                                                        }}
                                                        defaultValue=""
                                                    >
                                                        {[
                                                            { accessor: '선택', value: 0 },
                                                            { accessor: '로드맵', value: 162 },
                                                            { accessor: '전략맵', value: 163 }
                                                        ].map((field, index) => (
                                                            <option key={index} value={field.value} hidden={field.value === 0}>
                                                                {field.accessor}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {errors.typetype && <p className="text-red-500 text-sm mt-1">{errors.typetype}</p>}
                                                    </div>
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                        {formData.subCodeNm}
                                                    </div>
                                                )}

                                            </div>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.1 {!isEdit && RequiredSet.RequiredMark()}
                                                </label>
                                                {(levels[1][1] && levels[1][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level1"
                                                                className={`form-select ${errors.levelId1 ? 'border-red-500' : ''}`}
                                                                value={levels[2][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setLevels((prevLevels) => ({
                                                                        ...prevLevels,
                                                                        [2]: [selectedValue, [[]]],
                                                                    }));
                                                                    handleReplaceLevelId(Number(selectedValue || 0));
                                                                    setLevelId(2);
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        levelId1: selectedValue ? Number(selectedValue) : null,
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId1) {
                                                                        setErrors(prev => ({...prev, levelId1: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[1][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId1 && <p className="text-red-500 text-sm mt-1">{errors.levelId1}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId1Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.2 
                                                </label>
                                                {(levels[2][1] && levels[2][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level2"
                                                                className={`form-select ${errors.levelId2 ? 'border-red-500' : ''}`}
                                                                value={levels[3][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setLevels((prevLevels) => ({
                                                                        ...prevLevels,
                                                                        [3]: [selectedValue, [[]]],
                                                                    }));
                                                                    handleReplaceLevelId(Number(selectedValue || 0));
                                                                    setLevelId(3);
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        levelId2: selectedValue ? Number(selectedValue) : null,
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId2) {
                                                                        setErrors(prev => ({...prev, levelId2: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[2][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId2 && <p className="text-red-500 text-sm mt-1">{errors.levelId2}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId2Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.3 
                                                </label>
                                                {(levels[3][1] && levels[3][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level3"
                                                                className={`form-select ${errors.levelId3 ? 'border-red-500' : ''}`}
                                                                value={levels[4][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    if (selectedValue) {
                                                                        setLevels((prevLevels) => ({
                                                                            ...prevLevels,
                                                                            [4]: [selectedValue, [[]]],
                                                                        }));
                                                                        handleReplaceLevelId(Number(selectedValue || 0));
                                                                        setLevelId(4);
                                                                        setFormData((prev) => ({
                                                                            ...prev,
                                                                            levelId3: selectedValue ? Number(selectedValue) : null,
                                                                        }));
                                                                    }
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId3) {
                                                                        setErrors(prev => ({...prev, levelId3: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[3][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId3 && <p className="text-red-500 text-sm mt-1">{errors.levelId3}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId3Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.4 
                                                </label>
                                                {(levels[4][1] && levels[4][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level4"
                                                                className={`form-select ${errors.levelId4 ? 'border-red-500' : ''}`}
                                                                value={levels[5][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    if (selectedValue) {
                                                                        setLevels((prevLevels) => ({
                                                                            ...prevLevels,
                                                                            [5]: [selectedValue, [[]]],
                                                                        }));
                                                                        handleReplaceLevelId(Number(selectedValue || 0));
                                                                        setLevelId(5);
                                                                        setFormData((prev) => ({
                                                                            ...prev,
                                                                            levelId4: selectedValue ? Number(selectedValue) : null,
                                                                        }));
                                                                    }
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId4) {
                                                                        setErrors(prev => ({...prev, levelId4: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[4][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId4 && <p className="text-red-500 text-sm mt-1">{errors.levelId4}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId4Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.5
                                                </label>
                                                {(levels[5][1] && levels[5][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level5"
                                                                className={`form-select ${errors.levelId5 ? 'border-red-500' : ''}`}
                                                                value={levels[6][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setLevels((prevLevels) => ({
                                                                        ...prevLevels,
                                                                        [6]: [selectedValue, [[]]],
                                                                    }));
                                                                    handleReplaceLevelId(Number(selectedValue || 0));
                                                                    setLevelId(6);
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        levelId5: selectedValue ? Number(selectedValue) : null,
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId5) {
                                                                        setErrors(prev => ({...prev, levelId5: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[5][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId5 && <p className="text-red-500 text-sm mt-1">{errors.levelId5}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId5Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.6
                                                </label>
                                                {(levels[6][1] && levels[6][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level6"
                                                                className={`form-select ${errors.levelId6 ? 'border-red-500' : ''}`}
                                                                value={levels[7][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setLevels((prevLevels) => ({
                                                                        ...prevLevels,
                                                                        [7]: [selectedValue, [[]]],
                                                                    }));
                                                                    handleReplaceLevelId(Number(selectedValue || 0));
                                                                    setLevelId(7);
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        levelId6: selectedValue ? Number(selectedValue) : null,
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId6) {
                                                                        setErrors(prev => ({...prev, levelId6: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[6][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId6 && <p className="text-red-500 text-sm mt-1">{errors.levelId6}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId6Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    Lv.7
                                                </label>
                                                {(levels[7][1] && levels[7][1].length > 0) || isEdit ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="level5"
                                                                className={`form-select ${errors.levelId7 ? 'border-red-500' : ''}`}
                                                                value={levels[7][0] || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setLevels((prevLevels) => ({
                                                                        ...prevLevels,
                                                                        [7]: [selectedValue, [[]]],
                                                                    }));
                                                                    handleReplaceLevelId(Number(selectedValue || 0));
                                                                    setLevelId(7);
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        levelId7: selectedValue ? Number(selectedValue) : null,
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.levelId7) {
                                                                        setErrors(prev => ({...prev, levelId7: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {levels[7][1].map((item: any, index: number) => (
                                                                    <option key={index} value={item.levelId}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.levelId7 && <p className="text-red-500 text-sm mt-1">{errors.levelId7}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.levelId7Nm}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    버전 {!isEdit && RequiredSet.RequiredMark()}
                                                </label>
                                                {ictPlanMasters && ictPlanMasters.length > 0 ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="version"
                                                                className={`form-select ${errors.version ? 'border-red-500' : ''}`}
                                                                value={formData.version || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        version: Number(selectedValue),
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.version) {
                                                                        setErrors(prev => ({...prev, version: undefined}));
                                                                    }
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {ictPlanMasters.map((item: any, index: number) => (
                                                                    <option key={index} value={item.version}>
                                                                        {item.version}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.version && <p className="text-red-500 text-sm mt-1">{errors.version}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.version}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                    문서 선택 {!isEdit && RequiredSet.RequiredMark()}
                                                </label>
                                                {formData.version && ictPlanDetails && ictPlanDetails.length > 0 ? (
                                                    !isEdit ? (
                                                        <div className="flex flex-col w-full">
                                                            <select
                                                                id="ictDetailId"
                                                                className={`form-select ${errors.ictDetailId ? 'border-red-500' : ''}`}
                                                                value={formData.ictDetailId || ''}
                                                                onChange={(e) => {
                                                                    const selectedValue = e.target.value;
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        ictDetailId: Number(selectedValue),
                                                                    }));
                                                                }}
                                                            >
                                                                <option value="" hidden={true}>
                                                                    선택
                                                                </option>
                                                                {ictPlanDetails.map((item: any, index: number) => (
                                                                    <option key={index} value={item.detailId}>
                                                                        {item.subCodeNm}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {errors.ictDetailId && <p className="text-red-500 text-sm mt-1">{errors.ictDetailId}</p>}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]">
                                                            {formData.ictDetailTitle}
                                                        </div>
                                                    )
                                                ) : (
                                                    <div className="flex h-10 flex-1 items-center rounded-md border border-gray-300 bg-gray-100 px-4  dark:border-[#253b5c] dark:bg-[#1b2e4b]"></div>
                                                )}
                                            </div>

                                            {typeNm === '로드맵' && (
                                                <>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0 font-medium">
                                                            전략 검색기준 페이지 {RequiredSet.RequiredMark()}
                                                        </label>
                                                        <div className="flex flex-col w-full">
                                                            <div className="flex items-center gap-2">
                                                                <div className="flex flex-col w-full">
                                                                    <input
                                                                        type="text"
                                                                        className={`form-input ${errors.startPage ? 'border-red-500' : ''}`}
                                                                        placeholder="시작 페이지"
                                                                        value={formData.startPage || ''}
                                                                        onChange={(e) => {
                                                                            setFormData((prev) => ({
                                                                                ...prev,
                                                                                startPage: e.target.value ? Number(e.target.value) : null,
                                                                            }));
                                                                        }}
                                                                    />
                                                                    {errors.startPage && <p className="text-red-500 text-sm mt-1">{errors.startPage}</p>}
                                                                </div>

                                                                <div className="text-lg ">~</div>

                                                                <div className="flex flex-col w-full">
                                                                    <input
                                                                        type="text"
                                                                        className={`form-input ${errors.endPage ? 'border-red-500' : ''}`}
                                                                        placeholder="종료 페이지"
                                                                        value={formData.endPage || ''}
                                                                        onChange={(e) => {
                                                                            setFormData((prev) => ({
                                                                                ...prev,
                                                                                endPage: e.target.value ? Number(e.target.value) : null,
                                                                            }));
                                                                        }}
                                                                    />
                                                                    {errors.endPage && <p className="text-red-500 text-sm mt-1">{errors.endPage}</p>}
                                                                </div>
                                                            </div>
                                                            {errors.pageRange && <p className="text-red-500 text-sm mt-1">{errors.pageRange}</p>}
                                                        </div>
                                                    </div>
                                                </>
                                            )}

                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium break-keep">
                                                    표준화 대상 기술명 {RequiredSet.RequiredMark()}
                                                </label>
                                                {!isEdit && typeNm === '전략맵' ? (
                                                    <div>
                                                    <div className="flex flex-1 gap-2">
                                                        {formData.isCustomInput && (
                                                            <div className="flex flex-col w-full">
                                                                <input
                                                                    type="text"
                                                                    className={`form-input flex-1 ${errors.targetTechName ? 'border-red-500' : ''}`}
                                                                    placeholder="기술명을 입력하세요"
                                                                    value={formData.targetTechName || ''}
                                                                    onChange={(e) => {
                                                                        setFormData((prev) => ({
                                                                            ...prev,
                                                                            targetTechName: e.target.value,
                                                                        }));
                                                                        // 필드 변경 시 오류 제거
                                                                        if (errors.targetTechName) {
                                                                            setErrors(prev => ({...prev, targetTechName: undefined}));
                                                                        }
                                                                    }}
                                                                />
                                                                {errors.targetTechName && <p className="text-red-500 text-sm mt-1">{errors.targetTechName}</p>}
                                                            </div>
                                                        )}
                                                        <select
                                                            className={`form-select flex-1 ${!formData.isCustomInput && errors.targetTechName ? 'border-red-500' : ''}`}
                                                            value={formData.isCustomInput ? 'custom' : formData.targetTechName || ''}
                                                            onChange={(e) => {
                                                                const selectedValue = e.target.value;
                                                                if (selectedValue === 'custom') {
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        isCustomInput: true,
                                                                        targetTechName: '',
                                                                    }));
                                                                } else {
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        isCustomInput: false,
                                                                        targetTechName: selectedValue,
                                                                    }));
                                                                    // 필드 변경 시 오류 제거
                                                                    if (errors.targetTechName) {
                                                                        setErrors(prev => ({...prev, targetTechName: undefined}));
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            <option value="" hidden={true}>
                                                                선택
                                                            </option>
                                                            <option value="custom">직접입력</option>
                                                        </select>
                                                    </div>
                                                    {!formData.isCustomInput && errors.targetTechName && <p className="text-red-500 text-sm mt-1">{errors.targetTechName}</p>}

                                                    </div>
                                                ) : (
                                                    <div className="flex flex-col w-full">
                                                        <input
                                                            type="text"
                                                            className={`form-input ${errors.targetTechName ? 'border-red-500' : ''}`}
                                                            placeholder="텍스트 입력폼"
                                                            value={formData.targetTechName || ''}
                                                            onChange={(e) => {
                                                                setFormData((prev) => ({
                                                                    ...prev,
                                                                    targetTechName: e.target.value,
                                                                }));
                                                                // 필드 변경 시 오류 제거
                                                                if (errors.targetTechName) {
                                                                    setErrors(prev => ({...prev, targetTechName: undefined}));
                                                                }
                                                            }}
                                                        />
                                                        {errors.targetTechName && <p className="text-red-500 text-sm mt-1">{errors.targetTechName}</p>}
                                                    </div>
                                                )}
                                            </div>

                                            {typeNm === '전략맵' && (
                                                <>
                                                    {standardItems.map((item, index) => (
                                                        <div key={item.id} className="mb-4">
                                                            <div className="mb-1 items-center gap-1 sm:flex md:gap-10">
                                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium break-keep">
                                                                    중점 표준화 항목명 {RequiredSet.RequiredMark()}
                                                                </label>
                                                                <div className="w-full flex-1">
                                                                    <div className="flex gap-2">
                                                                        <div className="flex flex-col w-full">
                                                                            <input
                                                                                type="text"
                                                                                className={`form-input flex-1 ${errors[`standardItem_${index}_title`] ? 'border-red-500' : ''}`}
                                                                                value={item.title}
                                                                                onChange={(e) => {
                                                                                    const newItems = standardItems.map((i) => (i.id === item.id ? { ...i, title: e.target.value } : i));
                                                                                    setStandardItems(newItems);
                                                                                    // 필드 변경 시 오류 제거
                                                                                    if (errors[`standardItem_${index}_title`]) {
                                                                                        const newErrors = {...errors};
                                                                                        delete newErrors[`standardItem_${index}_title`];
                                                                                        setErrors(newErrors);
                                                                                    }
                                                                                }}
                                                                                placeholder="중점 항목을 입력하세요"
                                                                            />
                                                                            {errors[`standardItem_${index}_title`] && <p className="text-red-500 text-sm mt-1">{errors[`standardItem_${index}_title`]}</p>}
                                                                        </div>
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
                                                            <div className="mt-1 items-center gap-5 sm:flex md:gap-10">
                                                                <label htmlFor="activate" className="w-24 shrink-0 font-medium break-keep">
                                                                    전략 검색 기준 페이지 {RequiredSet.RequiredMark()}
                                                                </label>
                                                                <div className='flex flex-col gap-2'>
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="flex flex-col">
                                                                            <input
                                                                                type="text"
                                                                                className={`form-input ${errors[`standardItem_${index}_pageStart`] ? 'border-red-500' : ''}`}
                                                                                value={item.pageStart}
                                                                                onChange={(e) => {
                                                                                    const newItems = standardItems.map((i) => (i.id === item.id ? { ...i, pageStart: e.target.value } : i));
                                                                                    setStandardItems(newItems);
                                                                                    // 필드 변경 시 오류 제거
                                                                                    if (errors[`standardItem_${index}_pageStart`] || errors[`standardItem_${index}_pageRange`]) {
                                                                                        const newErrors = {...errors};
                                                                                        delete newErrors[`standardItem_${index}_pageStart`];
                                                                                        delete newErrors[`standardItem_${index}_pageRange`];
                                                                                        setErrors(newErrors);
                                                                                    }
                                                                                }}
                                                                            />
                                                                            {errors[`standardItem_${index}_pageStart`] && <p className="text-red-500 text-sm mt-1">{errors[`standardItem_${index}_pageStart`]}</p>}

                                                                        </div>
                                                                        <span>~</span>
                                                                        <div className="flex flex-col">
                                                                            <input
                                                                                type="text"
                                                                                className={`form-input ${errors[`standardItem_${index}_pageEnd`] ? 'border-red-500' : ''}`}
                                                                                value={item.pageEnd}
                                                                                onChange={(e) => {
                                                                                    const newItems = standardItems.map((i) => (i.id === item.id ? { ...i, pageEnd: e.target.value } : i));
                                                                                    setStandardItems(newItems);
                                                                                    // 필드 변경 시 오류 제거
                                                                                    if (errors[`standardItem_${index}_pageEnd`] || errors[`standardItem_${index}_pageRange`]) {
                                                                                        const newErrors = {...errors};
                                                                                        delete newErrors[`standardItem_${index}_pageEnd`];
                                                                                        delete newErrors[`standardItem_${index}_pageRange`];
                                                                                        setErrors(newErrors);
                                                                                    }
                                                                                }}
                                                                            />
                                                                            {errors[`standardItem_${index}_pageEnd`] && <p className="text-red-500 text-sm mt-1">{errors[`standardItem_${index}_pageEnd`]}</p>}
                                                                        </div>
                                                                    </div>
                                                                    {errors[`standardItem_${index}_pageRange`] && <p className="text-red-500 text-sm mt-1 ml-24">{errors[`standardItem_${index}_pageRange`]}</p>}
                                                                </div>
                                                            </div>
                                                            
                                                        </div>
                                                    ))}
                                                </>
                                            )}
                                            <div className={`mt-8 flex items-center   ${isEdit ? 'justify-center' : 'justify-end'} gap-2`}>
                                                <ListFormButton text='목록' type="button" onClick={handleClose} />
                                                {isEdit ? (
                                                    typeNm === '로드맵' ? (
                                                        // <UpdateFormButton text="수정" type="button" onClick={() => setIsUpdateModalOpen(true)} />
                                                        <UpdateFormButton text="수정" type="button" onClick={() => handleCheckValid()} />
                                                    ) : (
                                                        // <UpdateFormButton text="수정" type="button" onClick={() => setIsUpdateModalOpen(true)} />
                                                        <UpdateFormButton text="수정" type="button" onClick={() => handleCheckValid()} />
                                                    )
                                                ) : typeNm === '로드맵' ? (
                                                    // <CreateFormButton text="등록" type="button" onClick={() => setIsCreateModalOpen(true)} />
                                                    <CreateFormButton text="등록" type="button" onClick={() => handleCheckValid()} />
                                                ) : (
                                                    // <CreateFormButton text="등록" type="button" onClick={() => setIsCreateModalOpen(true)} />
                                                    <CreateFormButton text="등록" type="button" onClick={() => handleCheckValid()} />
                                                )}
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>


            <CheckModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onConfirm={typeNm === '로드맵' ? handleCreateRoamdmapAndClose : handleCreateStrategyAndClose}
                type="create"
            />

            <CheckModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                onConfirm={typeNm === '로드맵' ? handleUpdateRoadmapAndClose : handleUpdateStrategyAndClose}
                type="update"
            />
        </>
    );
};

export default RoadmapDialog;
