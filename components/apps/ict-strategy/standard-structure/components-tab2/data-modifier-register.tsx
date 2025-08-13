'use client';
import React, { Fragment, useEffect, useState } from 'react';
import { useApiPortals } from '@/services/icts';
import { CodeIdFusionResponse, LevelDropDownResponse, ModelDropDownResponse } from '@/types/icts/types';
import { Dialog } from '@headlessui/react';
import { Transition } from '@headlessui/react';
import { FormField } from '@/components/common/form/FormField';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import CheckModal from '@/components/common/modal/check-modal';
import { CreateFormButton, ListFormButton } from '@/components/common/button/form';
import { CreateEntrySchema, CreateEntryType } from '@/types/apps/ict-strategy/standard-structure/components-tab2/data-modifier-register/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFormData = {
    levelId: 0,
    levelId1: undefined,
    levelId2: undefined,
    levelId3: undefined,
    levelId4: undefined,
    levelId5: undefined,
    levelId6: undefined,
    levelId7: undefined,
    stdOrg1: '',
    stdOrg2: '',
    stdOrg3: '',
    stdNum: '',
    stdName: '',
    stdDesc: '',
    url: '',
    acceptedYear: '',
    fusionService: undefined,
};

type ModifierData_RegisterProp = {
    fetchData: () => void;
    setModal: (modal: boolean) => void;
    modal: boolean;
};

const ModifierData_Register = ({ fetchData, setModal, modal }: ModifierData_RegisterProp) => {
    const { getFusionCodeId, createEntry, getLevelDropDown, getModelDropDown } = useApiPortals();

    const [mainCodeList, setMainCodeList] = useState<any[]>([{ codeId: 0, codeNameKR: '융합서비스 선택', hidden: true }]); // CodeIdFusionResponse

    const [formData, setFormData] = useState<any>(defaultFormData);

    const [modelDropDown, setModelDropDown] = useState<ModelDropDownResponse>([]);

    const [modelvalueForRegister, setModelvalueForRegister] = useState<number>(0);

    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // LevelDropDownResponse
    const [level1DropDown, setLevel1DropDown] = useState<any[]>([]);
    const [level2DropDown, setLevel2DropDown] = useState<any[]>([]);
    const [level3DropDown, setLevel3DropDown] = useState<any[]>([]);
    const [level4DropDown, setLevel4DropDown] = useState<any[]>([]);
    const [level5DropDown, setLevel5DropDown] = useState<any[]>([]);
    const [level6DropDown, setLevel6DropDown] = useState<any[]>([]);
    const [level7DropDown, setLevel7DropDown] = useState<any[]>([]);

    const [level1Value, setLevel1Value] = useState<number | null>(null);
    const [level2Value, setLevel2Value] = useState<number | null>(null);
    const [level3Value, setLevel3Value] = useState<number | null>(null);
    const [level4Value, setLevel4Value] = useState<number | null>(null);
    const [level5Value, setLevel5Value] = useState<number | null>(null);
    const [level6Value, setLevel6Value] = useState<number | null>(null);
    const [level7Value, setLevel7Value] = useState<number | null>(null);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        getValues,
        reset,
    } = useForm<CreateEntryType>({
        resolver: zodResolver(CreateEntrySchema as any),
        defaultValues: {
            ...defaultFormData,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        setIsRegisterModalOpen(true);
    });

    const CreateEntry = async () => {
        const findLastValidLevelId = () => {
            for (let i = 7; i >= 1; i--) {
                const levelId = formData[`levelId${i}`];
                if (levelId !== null) {
                    return levelId;
                }
            }
            return null;
        };

        const lastLevelId = findLastValidLevelId();

        const request = {
            ...formData,
            levelId: lastLevelId ? lastLevelId : formData.levelId,
            levelId1: formData.levelId1 ? formData.levelId1 : null,
            levelId2: formData.levelId2 ? formData.levelId2 : null,
            levelId3: formData.levelId3 ? formData.levelId3 : null,
            levelId4: formData.levelId4 ? formData.levelId4 : null,
            levelId5: formData.levelId5 ? formData.levelId5 : null,
            levelId6: formData.levelId6 ? formData.levelId6 : null,
            levelId7: formData.levelId7 ? formData.levelId7 : null,
            acceptedYear: formData.acceptedYear ? formData.acceptedYear : null,
            fusionService: formData.fusionService ? formData.fusionService : null,
            url: formData.url ? formData.url : null,
            stdOrg2: formData.stdOrg2 ? formData.stdOrg2 : null,
            stdOrg3: formData.stdOrg3 ? formData.stdOrg3 : null,
        };

        try {
            const response = await createEntry(request);
            console.log('response api create entry', response);
        } catch (error) {
            console.log('Error creating entry:', error);
        }
    };

    const handleCreateEntry = () => {
        setIsRegisterModalOpen(false);
        setIsLoading(true);

        try {
            CreateEntry();
            fetchData();
        } catch (error) {
            console.log('Error creating entry:', error);
        }

        setModal(false);
        setIsLoading(false);
    };

    const GetModelDropDown = async () => {
        const request = {
            upCodeId: 112,
        };

        try {
            const response = await getModelDropDown(request);
            setModelDropDown(response);
        } catch (error) {
            console.log('Error fetching model drop down:', error);
        }
    };

    // 레벨 변경 시 다음 레벨 데이터 조회
    const GetLevelDropDown = async (modelId: number, level: number, upLevelId: number | null) => {
        try {
            const response = await getLevelDropDown({
                modelId: modelId,
                lv: level,
                upLevelId: upLevelId,
            });

            switch (level) {
                case 1:
                    // 1차 분류값이 변경되면 2차부터 모두 리셋
                    setFormData((prev) => ({
                        ...prev,
                        levelId1: null,
                        levelId2: null,
                        levelId3: null,
                        levelId4: null,
                        levelId5: null,
                        levelId6: null,
                        levelId7: null,
                    }));
                    setLevel1DropDown(response);
                    setLevel2DropDown([]);
                    setLevel3DropDown([]);
                    setLevel4DropDown([]);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    setLevel1Value(null);
                    setLevel2Value(null);
                    setLevel3Value(null);
                    setLevel4Value(null);
                    setLevel5Value(null);
                    setLevel6Value(null);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId1', 0);
                    } else {
                        setValue('levelId1', undefined);
                    }
                    setValue('levelId2', undefined);
                    setValue('levelId3', undefined);
                    setValue('levelId4', undefined);
                    setValue('levelId5', undefined);
                    setValue('levelId6', undefined);
                    setValue('levelId7', undefined);
                    break;
                case 2:
                    // 2차 분류값이 변경되면 3차부터 모두 리셋
                    setFormData((prev) => ({
                        ...prev,
                        levelId2: null,
                        levelId3: null,
                        levelId4: null,
                        levelId5: null,
                        levelId6: null,
                        levelId7: null,
                    }));
                    setLevel2DropDown(response);
                    setLevel3DropDown([]);
                    setLevel4DropDown([]);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    setLevel2Value(null);
                    setLevel3Value(null);
                    setLevel4Value(null);
                    setLevel5Value(null);
                    setLevel6Value(null);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId2', 0);
                    } else {
                        setValue('levelId2', undefined);
                    }
                    setValue('levelId3', undefined);
                    setValue('levelId4', undefined);
                    setValue('levelId5', undefined);
                    setValue('levelId6', undefined);
                    setValue('levelId7', undefined);
                    break;
                case 3:
                    setFormData((prev) => ({
                        ...prev,
                        levelId3: null,
                        levelId4: null,
                        levelId5: null,
                        levelId6: null,
                        levelId7: null,
                    }));
                    setLevel3DropDown(response);
                    setLevel4DropDown([]);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    setLevel3Value(null);
                    setLevel4Value(null);
                    setLevel5Value(null);
                    setLevel6Value(null);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId3', 0);
                    } else {
                        setValue('levelId3', undefined);
                    }
                    setValue('levelId4', undefined);
                    setValue('levelId5', undefined);
                    setValue('levelId6', undefined);
                    setValue('levelId7', undefined);
                    break;
                case 4:
                    setFormData((prev) => ({
                        ...prev,
                        levelId4: null,
                        levelId5: null,
                        levelId6: null,
                        levelId7: null,
                    }));
                    setLevel4DropDown(response);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    setLevel4Value(null);
                    setLevel5Value(null);
                    setLevel6Value(null);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId4', 0);
                    } else {
                        setValue('levelId4', undefined);
                    }
                    setValue('levelId5', undefined);
                    setValue('levelId6', undefined);
                    setValue('levelId7', undefined);
                    break;
                case 5:
                    setFormData((prev) => ({
                        ...prev,
                        levelId5: null,
                        levelId6: null,
                        levelId7: null,
                    }));
                    setLevel5DropDown(response);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    setLevel5Value(null);
                    setLevel6Value(null);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId5', 0);
                    } else {
                        setValue('levelId5', undefined);
                    }
                    setValue('levelId6', undefined);
                    setValue('levelId7', undefined);
                    break;
                case 6:
                    setFormData((prev) => ({
                        ...prev,
                        levelId6: null,
                        levelId7: null,
                    }));
                    setLevel6DropDown(response);
                    setLevel7DropDown([]);
                    setLevel6Value(null);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId6', 0);
                    } else {
                        setValue('levelId6', undefined);
                    }
                    setValue('levelId7', undefined);
                    break;
                case 7:
                    setFormData((prev) => ({
                        ...prev,
                        levelId7: null,
                    }));
                    setLevel7DropDown(response);
                    setLevel7Value(null);
                    if (response && response.length > 0) {
                        setValue('levelId7', 0);
                    } else {
                        setValue('levelId7', undefined);
                    }
                    break;
            }
        } catch (error) {
            console.error('Error fetching level dropdown:', error);
        }
    };

    useEffect(() => {
        resetData();

        // formData의 level 값들도 초기화
        setFormData((prev) => ({
            ...prev,
            levelId1: null,
            levelId2: null,
            levelId3: null,
            levelId4: null,
            levelId5: null,
            levelId6: null,
            levelId7: null,
        }));

        if (modelvalueForRegister > 0) {
            setFormData((prev) => ({
                ...prev,
                levelId1: null,
                levelId2: null,
                levelId3: null,
                levelId4: null,
                levelId5: null,
                levelId6: null,
                levelId7: null,
            }));
            setLevel1DropDown([]);
            setLevel2DropDown([]);
            setLevel3DropDown([]);
            setLevel4DropDown([]);
            setLevel5DropDown([]);
            setLevel6DropDown([]);
            setLevel7DropDown([]);
            setLevel1Value(null);
            setLevel2Value(null);
            setLevel3Value(null);
            setLevel4Value(null);
            setLevel5Value(null);
            setLevel6Value(null);
            setLevel7Value(null);
            setValue('levelId1', undefined);
            setValue('levelId2', undefined);
            setValue('levelId3', undefined);
            setValue('levelId4', undefined);
            setValue('levelId5', undefined);
            setValue('levelId6', undefined);
            setValue('levelId7', undefined);
            GetLevelDropDown(modelvalueForRegister, 1, null);
        }
    }, [modelvalueForRegister]);

    useEffect(() => {
        if (level1Value && level1Value > 0) {
            GetLevelDropDown(modelvalueForRegister, 2, level1Value);
        }
    }, [level1Value]);

    useEffect(() => {
        if (level2Value && level2Value > 0) {
            GetLevelDropDown(modelvalueForRegister, 3, level2Value);
        }
    }, [level2Value]);

    useEffect(() => {
        if (level3Value && level3Value > 0) {
            GetLevelDropDown(modelvalueForRegister, 4, level3Value);
        }
    }, [level3Value]);

    useEffect(() => {
        if (level4Value && level4Value > 0) {
            GetLevelDropDown(modelvalueForRegister, 5, level4Value);
        }
    }, [level4Value]);

    useEffect(() => {
        if (level5Value && level5Value > 0) {
            GetLevelDropDown(modelvalueForRegister, 6, level5Value);
        }
    }, [level5Value]);

    useEffect(() => {
        if (level6Value && level6Value > 0) {
            GetLevelDropDown(modelvalueForRegister, 7, level6Value);
        }
    }, [level6Value]);

    useEffect(() => {
        GetModelDropDown();
    }, []);

    const fetchFusionCodeList = async () => {
        const requestData = {
            upCodeId: 119,
        };

        try {
            const data = await getFusionCodeId(requestData);
            setMainCodeList([{ codeId: 0, codeNameKR: '융합서비스 선택', hidden: true }, ...data]);
        } catch (error) {
            console.log('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchFusionCodeList();
    }, []);

    const resetData = (task = '') => {
        if (task) {
            setFormData(defaultFormData);
        }
        setLevel1Value(0);
        setLevel2Value(0);
        setLevel3Value(0);
        setLevel4Value(0);
        setLevel5Value(0);
        setLevel6Value(0);
        setLevel7Value(0);
        setLevel1DropDown([]);
        setLevel2DropDown([]);
        setLevel3DropDown([]);
        setLevel4DropDown([]);
        setLevel5DropDown([]);
        setLevel6DropDown([]);
        setLevel7DropDown([]);
    };

    useEffect(() => {
        resetData('all');
    }, [modal]);

    return (
        <>
            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={() => {
                        setModal(false);
                        resetData();
                        reset();
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                    <>
                                        <div>
                                            <ModalCloseButton
                                                handleCloseModal={() => {
                                                    setModal(false);
                                                    resetData();
                                                    reset();
                                                }}
                                            />
                                            <ModalTitle title={'엔트리 추가'} />

                                            <div>
                                                <FormField.Select
                                                    label="모델"
                                                    name="model"
                                                    error={errors.levelId?.message}
                                                    options={modelDropDown.map((code) => ({
                                                        label: code.techDivName,
                                                        value: code.modelId,
                                                    }))}
                                                    value={formData.levelId}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId: Number(value),
                                                        }));
                                                        setValue('levelId', Number(value), { shouldValidate: true });
                                                        setModelvalueForRegister(Number(value));
                                                    }}
                                                    // placeholder="모델 선택"
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-200 relative"
                                                    required
                                                />

                                                <FormField.Select
                                                    label="1차 분류값"
                                                    name="levelId1"
                                                    error={errors.levelId1?.message}
                                                    options={level1DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                    }))}
                                                    value={formData.levelId1 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId1: Number(value),
                                                        }));
                                                        formData.levelId2 = null;
                                                        if (!level1DropDown || level1DropDown?.length === 0 || modelvalueForRegister === 0) {
                                                        }
                                                        setValue('levelId1', Number(value), { shouldValidate: true });
                                                        setLevel1Value(Number(value));
                                                        // setLevel2Value(null);
                                                        // setLevel2DropDown([]);
                                                    }}
                                                    disabled={!level1DropDown || level1DropDown?.length === 0 || modelvalueForRegister === 0}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-190 relative"
                                                    required={level1DropDown && level1DropDown?.length !== 0 && modelvalueForRegister !== 0}
                                                />

                                                <FormField.Select
                                                    label="2차 분류값"
                                                    name="levelId2"
                                                    error={errors.levelId2?.message}
                                                    options={level2DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                    }))}
                                                    value={formData.levelId2 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId2: Number(value),
                                                        }));
                                                        if (!level2DropDown || level2DropDown?.length === 0 || level1Value === (0 || null)) {
                                                        }
                                                        setValue('levelId2', Number(value), { shouldValidate: true });
                                                        setLevel2Value(Number(value));
                                                        // setLevel3Value(null);
                                                        // setLevel3DropDown([]);
                                                    }}
                                                    disabled={!level2DropDown || level2DropDown?.length === 0 || level1Value === (0 || null)}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-180 relative"
                                                    required={level2DropDown && level2DropDown?.length !== 0 && level1Value !== (0 || null)}
                                                />

                                                <FormField.Select
                                                    label="3차 분류값"
                                                    name="levelId3"
                                                    error={errors.levelId3?.message}
                                                    options={level3DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                        hidden: code.hidden,
                                                    }))}
                                                    value={formData.levelId3 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId3: Number(value),
                                                        }));
                                                        if (!level3DropDown || level3DropDown?.length === 0 || level2Value === (0 || null)) {
                                                        }
                                                        setValue('levelId3', Number(value), { shouldValidate: true });
                                                        setLevel3Value(Number(value));
                                                        // setLevel4Value(null);
                                                        // setLevel4DropDown([]);
                                                    }}
                                                    disabled={!level3DropDown || level3DropDown?.length === 0 || level2Value === (0 || null)}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-170 relative"
                                                    required={level3DropDown && level3DropDown?.length !== 0 && level2Value !== (0 || null)}
                                                />

                                                <FormField.Select
                                                    label="4차 분류값"
                                                    name="levelId4"
                                                    error={errors.levelId4?.message}
                                                    options={level4DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                        hidden: code.hidden,
                                                    }))}
                                                    value={formData.levelId4 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId4: Number(value),
                                                        }));
                                                        if (!level4DropDown || level4DropDown?.length === 0 || level1Value === (0 || null)) {
                                                        }
                                                        setValue('levelId4', Number(value), { shouldValidate: true });
                                                        setLevel4Value(Number(value));
                                                        // setLevel5Value(null);
                                                        // setLevel5DropDown([]);
                                                    }}
                                                    disabled={!level4DropDown || level4DropDown?.length === 0 || level3Value === (0 || null)}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-160 relative"
                                                    required={level4DropDown && level4DropDown?.length !== 0 && level3Value !== (0 || null)}
                                                />

                                                <FormField.Select
                                                    label="5차 분류값"
                                                    name="levelId5"
                                                    error={errors.levelId5?.message}
                                                    options={level5DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                        hidden: code.hidden,
                                                    }))}
                                                    value={formData.levelId5 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId5: Number(value),
                                                        }));
                                                        if (!level5DropDown || level5DropDown?.length === 0 || level1Value === (0 || null)) {
                                                        }
                                                        setValue('levelId5', Number(value), { shouldValidate: true });
                                                        setLevel5Value(Number(value));
                                                        // setLevel6Value(null);
                                                        // setLevel6DropDown([]);
                                                    }}
                                                    disabled={!level5DropDown || level5DropDown?.length === 0 || level4Value === (0 || null)}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-150 relative"
                                                    required={level5DropDown && level5DropDown?.length !== 0 && level4Value !== (0 || null)}
                                                />

                                                <FormField.Select
                                                    label="6차 분류값"
                                                    name="levelId6"
                                                    error={errors.levelId6?.message}
                                                    options={level6DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                        hidden: code.hidden,
                                                    }))}
                                                    value={formData.levelId6 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId6: Number(value),
                                                        }));
                                                        if (!level6DropDown || level6DropDown?.length === 0 || level1Value === (0 || null)) {
                                                        }
                                                        setValue('levelId6', Number(value), { shouldValidate: true });
                                                        setLevel6Value(Number(value));
                                                        // setLevel7Value(null);
                                                        // setLevel7DropDown([]);
                                                    }}
                                                    disabled={!level6DropDown || level6DropDown?.length === 0 || level5Value === (0 || null)}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-140 relative"
                                                    required={level6DropDown && level6DropDown?.length !== 0 && level5Value !== (0 || null)}
                                                />

                                                <FormField.Select
                                                    label="7차 분류값"
                                                    name="levelId7"
                                                    error={errors.levelId7?.message}
                                                    options={level7DropDown.map((code) => ({
                                                        label: code.name,
                                                        value: code.levelId,
                                                        hidden: code.hidden,
                                                    }))}
                                                    value={formData.levelId7 || ''}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            levelId7: Number(value),
                                                        }));
                                                        if (!level7DropDown || level7DropDown?.length === 0 || level1Value === (0 || null)) {
                                                        }
                                                        setValue('levelId7', Number(value), { shouldValidate: true });
                                                        setLevel7Value(Number(value));
                                                    }}
                                                    disabled={!level7DropDown || level7DropDown?.length === 0 || level6Value === (0 || null)}
                                                    minWidth="min-w-[7.25rem]"
                                                    className="z-130 relative"
                                                    required={level7DropDown && level7DropDown?.length !== 0 && level6Value !== (0 || null)}
                                                />

                                                <FormField.Input
                                                    label="표준번호"
                                                    id="stdNum"
                                                    type="text"
                                                    error={errors.stdNum?.message}
                                                    value={formData.stdNum}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, stdNum: e.target.value })), setValue('stdNum', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    required
                                                />

                                                <FormField.Input
                                                    label="표준명"
                                                    id="stdName"
                                                    type="text"
                                                    error={errors.stdName?.message}
                                                    value={formData.stdName}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, stdName: e.target.value })), setValue('stdName', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    required
                                                    maxLength={200}
                                                />
                                                {/* 
                                                <FormField.Input
                                                    label="표준화기구"
                                                    id="stdOrg"
                                                    type="text"
                                                    error={errors.stdOrg?.message}
                                                    value={formData.stdOrg}
                                                    onChange={(e) => {setFormData((prev) => ({ ...prev, stdOrg: e.target.value }))}}
                                                    minWidth="min-w-[7.25rem]"
                                                    required
                                                /> */}

                                                <FormField.Input
                                                    label="표준화기구 구분1"
                                                    id="stdOrg1"
                                                    error={errors.stdOrg1?.message}
                                                    type="text"
                                                    value={formData.stdOrg1}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, stdOrg1: e.target.value })), setValue('stdOrg1', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    required
                                                    maxLength={200}
                                                />

                                                <FormField.Input
                                                    label="표준화기구 구분2"
                                                    id="stdOrg2"
                                                    error={errors.stdOrg2?.message}
                                                    type="text"
                                                    value={formData.stdOrg2}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, stdOrg2: e.target.value })), setValue('stdOrg2', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    // required
                                                    maxLength={200}
                                                />

                                                <FormField.Input
                                                    label="표준화기구 구분3"
                                                    id="stdOrg3"
                                                    error={errors.stdOrg3?.message}
                                                    type="text"
                                                    value={formData.stdOrg3}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, stdOrg3: e.target.value })), setValue('stdOrg3', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    // required
                                                    maxLength={200}
                                                />

                                                <FormField.TextArea
                                                    label="주요 내용"
                                                    id="stdDesc"
                                                    error={errors.stdDesc?.message}
                                                    value={formData.stdDesc}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, stdDesc: e.target.value })), setValue('stdDesc', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    required
                                                    maxLength={1200}
                                                />

                                                <FormField.Input
                                                    label="링크"
                                                    id="url"
                                                    type="text"
                                                    error={errors.url?.message}
                                                    value={formData.url}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, url: e.target.value })), setValue('url', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    // required
                                                />

                                                <FormField.Input
                                                    label="채택연도"
                                                    id="acceptedYear"
                                                    error={errors.acceptedYear?.message}
                                                    type="text"
                                                    value={formData.acceptedYear}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, acceptedYear: e.target.value })), setValue('acceptedYear', e.target.value, { shouldValidate: true });
                                                    }}
                                                    minWidth="min-w-[7.25rem]"
                                                    // required
                                                    maxLength={200}
                                                />

                                                <FormField.Select
                                                    label="융합서비스"
                                                    name="fusionService"
                                                    error={errors.fusionService?.message}
                                                    options={mainCodeList.map((code) => ({
                                                        label: code.codeNameKR,
                                                        value: code.codeId,
                                                        hidden: code.hidden,
                                                    }))}
                                                    value={formData.fusionService}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            fusionService: Number(value),
                                                        }));
                                                        setValue('fusionService', Number(value), { shouldValidate: true });
                                                    }}
                                                    // placeholder="융합서비스 선택"
                                                    minWidth="min-w-[7.25rem]"
                                                    // required
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                text="목록"
                                                onClick={() => {
                                                    setModal(false);
                                                    resetData();
                                                    reset();
                                                }}
                                            />
                                            <CreateFormButton text="등록" onClick={() => onSubmit()} />
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal
                isOpen={isRegisterModalOpen}
                onClose={() => setIsRegisterModalOpen(false)}
                onConfirm={handleCreateEntry}
                type="update"
                title="엔트리 등록"
                message="엔트리 등록을 진행하시겠습니까?"
            />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default ModifierData_Register;
