'use client';
import { CreateFormButton, DownloadFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, SecondaryButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/icts';
import { CreateCmsSurveySchema, CreateCmsSurveyType, UpdateCmsSurveySchema, UpdateCmsSurveyType, UpdateCmsSurveyDetailSchema, UpdateCmsSurveyDetailType } from '@/types/apps/survey-manager/schema';
import { SurveyDetail, SurveyDetailOptions, SurveysItem } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import DatePicker from '@/components/common/datepicker/date-picker';
import { addDays, format } from 'date-fns';

const defaultFormData = {
    surveyId: 0,
    title: '',
    activeFlag: 'N',
    guideText: '',
    category: 0,
    categoryName: '',
    surveyName: '',
};

const defaultSurveyDetail: SurveyDetail & { etcYnId: number | null } = {
    surveyId: 0,
    updatableFlag: 'N',
    questions: [],
    etcYnId: null,
};

const defaultFilters = {
    activeFlag: '',
    category: '',
    surveyName: '',
};

const activeflags = [
    { accessor: '', title: '전체' },
    { accessor: 'Y', title: '활성' },
    { accessor: 'N', title: '비활성' },
];

// 고정 필터 추가
let fixedFilters = defaultFilters;

const SurveyManager = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<SurveysItem[]>([]);
    const [showDialog, setShowDialog] = useState(false);
    const [viewer, setViewer] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [download, setDownload] = useState(false);
    const [category, setCategory] = useState<number>(0);
    const {
        getSurveys,
        getSurvey,
        postDeleteSurvey,
        postUpdateSurvey,
        postCreateSurvey,
        getSurveyCategory,
        getSurveyStatistic,
        postCreateSurveyDetail,
        postUpdateSurveyDetail,
        getSurveyQuestionOptions,
        getSurveyDetail,
    } = useApiPortals();

    const [formData, setFormData] = useState(defaultFormData);
    const [surveyId, setSurveyId] = useState<number>(0);
    const [surveyDetail, setSurveyDetail] = useState<SurveyDetail>(defaultSurveyDetail);
    const [deletedQuestionIdList, setDeletedQuestionIdList] = useState<number[]>([]);
    const [deletedOptionIdList, setDeletedOptionIdList] = useState<number[]>([]);

    const [surveyIdDel, setSurveyIdDel] = useState<number>();

    const [surveyName, setSurveyName] = useState('');
    const [guideTextForPreview, setGuideTextForPreview] = useState('');
    const [surveypreviewModal, setSurveyPreviewModal] = useState(false);
    const [surveyCategory, setSurveyCategory] = useState<any[]>([]);
    const [surveyQuestionOptions, setSurveyQuestionOptions] = useState<any>([]);

    const [refreshKey, setRefreshKey] = useState(0);

    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [isCreateDetailModalOpen, setIsCreateDetailModalOpen] = useState<boolean>(false);
    const [isUpdateDetailModalOpen, setIsUpdateDetailModalOpen] = useState<boolean>(false);
    const [statisticModalOpen, setStatisticModalOpen] = useState<boolean>(false);
    const [startDate, setStartDate] = useState<Date>(addDays(new Date(), -30));
    const [endDate, setEndDate] = useState<Date>(addDays(new Date(), 30));
    const [selectedSurvey, setSelectedSurvey] = useState<SurveysItem|null>(null);

    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateCmsSurveyType | UpdateCmsSurveyType | UpdateCmsSurveyDetailType>({
        resolver: zodResolver(viewer ? (UpdateCmsSurveyDetailSchema as any) : isEdit ? (UpdateCmsSurveySchema as any) : (CreateCmsSurveySchema as any)),
        defaultValues: viewer ? defaultSurveyDetail : defaultFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (viewer) {
            if (isEdit) {
                setIsUpdateDetailModalOpen(true);
            } else {
                setIsCreateDetailModalOpen(true);
            }
        } else {
            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        }
    });

    const fetchSurveyData = async (page: number) => {
        const requestData = {
            category: fixedFilters.category === '' ? null : fixedFilters.category,
            activeFlag: fixedFilters.activeFlag === '' ? null : fixedFilters.activeFlag,
            surveyName: fixedFilters.surveyName === '' ? null : fixedFilters.surveyName,
        };

        try {
            const response = await getSurveys(requestData, page - 1, pageSize);
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));

            setRecordsData(sortedResponse);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching board data:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.activeFlag = '';
        fixedFilters.category = '';
        fetchSurveyData(page);
    }, []);

    const getSurveryCategory = async () => {
        const request = {
            upCodeId: 22,
        };

        try {
            const response = await getSurveyCategory(request);
            setSurveyCategory(response);
        } catch (error) {
            console.log('Error fetching survey category:', error);
        }
    };

    const getSurveryQuestionOptions = async () => {
        const request = {
            upCodeId: 561,
        };

        try {
            const response = await getSurveyQuestionOptions(request);
            setSurveyQuestionOptions(response);
        } catch (error) {
            console.log('Error fetching survey question options:', error);
        }
    };

    const getSurveyInfo = async (surveyId: number) => {
        setSurveyId(surveyId);

        try {
            const response = await getSurvey({
                surveyId: surveyId,
            });

            let categoryId = 0;
            if (response.categoryName) {
                const matchingCategory = surveyCategory.find((cat) => cat.codeKrName === response.categoryName);
                if (matchingCategory) {
                    categoryId = Number(matchingCategory.codeId);
                }
            }

            setFormData({
                ...formData,
                surveyName: response.surveyName,
                surveyId: response.surveyId,
                activeFlag: response.activeFlag,
                guideText: response.guideText || '',
                categoryName: response.categoryName,
                category: categoryId,
            });
            setCategory(categoryId);
        } catch (error) {
            console.log('Error delete board details:', error);
        }
    };

    const handleCreateSurvey = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request = {
            category: category,
            activeFlag: formData.activeFlag,
            surveyName: formData.surveyName || '',
            guideText: formData.guideText || '',
        };

        try {
            await postCreateSurvey(request);
            fetchSurveyData(page);
        } catch (error) {
            console.log('Error creating survey:', error);
        }

        handleCancelSurvey();
        setIsLoading(false);
    };

    const handleUpdateSurvey = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const request = {
            surveyId: surveyId,
            category: category ? category : formData.category,
            activeFlag: formData.activeFlag,
            surveyName: formData.surveyName,
            guideText: formData.guideText,
        };

        try {
            await postUpdateSurvey(request);

            fetchSurveyData(page);
        } catch (error) {
            console.log('Error update survey details:', error);
        }

        handleCancelSurvey();
        setIsLoading(false);
    };

    const handleDeleteSurvey = async () => {
        setIsDeleteModalOpen(false);
        if (!surveyIdDel) return;
        setIsLoading(true);

        const request = {
            surveyId: surveyIdDel,
        };

        try {
            await postDeleteSurvey(request);
            fetchSurveyData(page);
        } catch (error) {
            console.log('Error delete survey details:', error);
        } finally {
            setFormData(defaultFormData);
            setIsLoading(false);
        }
    };

    const handleCancelSurvey = async () => {
        setShowDialog(false);
        setTimeout(() => {
            setFormData(defaultFormData);
            setCategory(defaultFormData.category);
            setIsEdit(false);
            reset(defaultFormData);
        }, 200);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const openEditDialog = async (row: SurveysItem) => {
        const res = await getSurveyInfo(row.surveyId);
        console.log(res);
        setIsEdit(true);
        setShowDialog(true);
    };

    const openAddDialog = () => {
        setIsEdit(false);
        setShowDialog(true);
    };


    const handleDownloadStatistic = async () => {
        if (selectedSurvey) {
            handleDownloadSurveyStatistic(selectedSurvey);
        }
    }

    const handleStatisticModalClose = () => {
        setStatisticModalOpen(false);
        setSelectedSurvey(null);
        setStartDate(addDays(new Date(), -30));
        setEndDate(addDays(new Date(), 30));
    };

    const handleStatisticModalOpen = (row: SurveysItem) => {
        setStatisticModalOpen(true);
        setSelectedSurvey(row);
    };

    useEffect(() => {
        getSurveryCategory();
    }, []);

    useEffect(() => {
        getSurveryQuestionOptions();
    }, []);

    const getSurveyDetailInfo = async (surveyId: number) => {
        const request = {
            surveyId: surveyId,
        };

        try {
            setSurveyId(surveyId);
            const response = await getSurveyDetail(request);
            if (response) {
                const formattedResponse = {
                    surveyId: response.surveyId,
                    updatableFlag: response.updatableFlag,
                    questions: response.questions.map((q) => ({
                        questionId: q.questionId,
                        questionNum: q.questionNum,
                        type: q.type,
                        content: q.content,
                        options: q.options?.filter((o) => o.content !== '기타 답변') || [],
                        etcYn: q.etcYn || 'N',
                        requiredYn: q.requiredYn || 'N',
                        multiYn: q.multiYn || 'N',
                        satisfactionLv: q.satisfactionLv || 0,
                        etcYnId: q.options?.find((o) => o.content === '기타 답변')?.optionId || null,
                        deletableFlag: q.deletableFlag || 'N',
                    })),
                };
                setSurveyDetail(formattedResponse);
            } else {
                setIsEdit(false);
                setSurveyDetail(defaultSurveyDetail);
            }
        } catch (error) {
            console.log('Error fetching survey details:', error);
            setSurveyDetail(defaultSurveyDetail);
        }
    };

    const handleViewClick = async (row: SurveysItem) => {
        try {
            await getSurveyDetailInfo(row.surveyId);
            setSurveyName(row.surveyName);
            setViewer(true);
        } catch (error) {
            console.log('Error loading survey details:', error);
        }
    };

    const handleCloseView = () => {
        setViewer(false);
        setTimeout(() => {
            setSurveyDetail(defaultSurveyDetail);
            setDeletedQuestionIdList([]);
            setDeletedOptionIdList([]);
            setIsEdit(false);
            setSurveyId(0);
            setRefreshKey(0);
            reset(defaultFormData);
        }, 200);
    };

    const handleUpdateDetailSurvey = async () => {
        if (isCreateDetailModalOpen) {
            setIsCreateDetailModalOpen(false);
        } else {
            setIsUpdateDetailModalOpen(false);
        }
        setIsLoading(true);

        try {
            let currentDeletedOptionIds = [...deletedOptionIdList];

            const surveyUpdateDetails = surveyDetail.questions.map((detail) => {
                let updatedOptions = detail.options;

                if (detail.etcYn === 'N' && detail.etcYnId) {
                    currentDeletedOptionIds.push(detail.etcYnId);
                    detail.etcYnId = null;
                }

                if (detail.etcYn === 'Y' && detail.options) {
                    const lastOptionNum = Math.max(...detail.options.map((opt) => opt.optionNum), 0);
                    updatedOptions = [
                        ...detail.options,
                        {
                            optionId: detail.etcYnId,
                            optionNum: lastOptionNum + 1,
                            content: '기타 답변',
                        },
                    ];
                }

                return {
                    questionId: detail.questionId ? detail.questionId : null,
                    questionNum: detail.questionNum,
                    type: detail.type,
                    content: detail.content,
                    options: updatedOptions
                        ? updatedOptions.map((option) => ({
                              optionId: option.optionId,
                              optionNum: option.optionNum,
                              content: option.content,
                          }))
                        : null,
                    satisfactionLv: detail.satisfactionLv,
                    etcYn: detail.etcYn,
                    requiredYn: detail.requiredYn,
                    multiYn: detail.multiYn,
                };
            });

            const updateList = {
                surveyId: surveyId,
                questions: surveyUpdateDetails,
            };

            await postUpdateSurveyDetail({
                updateList: updateList,
                deletedOptionIdList: currentDeletedOptionIds,
                deletedQuestionIdList: deletedQuestionIdList,
            });
        } catch (error) {
            console.log('Error update survey details:', error);
        }
        
        handleCloseView();
        setIsLoading(false);
    };

    const handleAnswerChange = (questionNum: number, answerIndex: number, value: string) => {
        setSurveyDetail((prevSurveyDetail) => ({
            ...prevSurveyDetail,
            questions: prevSurveyDetail.questions.map((q) => {
                if (q.questionNum === questionNum && q.options) {
                    const newSurveyOptionList = [...q.options];
                    newSurveyOptionList[answerIndex] = {
                        ...newSurveyOptionList[answerIndex],
                        content: value,
                    };
                    return { ...q, options: newSurveyOptionList };
                }
                return q;
            }),
        }));
    };

    const addAnswer = (questionNum: number) => {
        setSurveyDetail((prevSurveyDetail) => ({
            ...prevSurveyDetail,
            questions: prevSurveyDetail.questions.map((q) => {
                if (q.questionNum === questionNum) {
                    const currentOptions = q.options || [];
                    return {
                        ...q,
                        options: [
                            ...currentOptions,
                            {
                                optionId: null,
                                optionNum: (currentOptions.length || 0) + 1,
                                content: '',
                            },
                        ],
                    };
                }
                return q;
            }),
        }));
    };

    const deleteAnswer = (questionNum: number, answerIndex: number) => {
        setSurveyDetail((prevSurveyDetail) => {
            const updatedSurveyDetail = {
                ...prevSurveyDetail,
                questions: prevSurveyDetail.questions.map((q) => {
                    if (q.questionNum !== questionNum || !q.options) return q;

                    const reorderedOptions = q.options
                        .filter((_, idx) => idx !== answerIndex)
                        .map((option, idx) => ({
                            ...option,
                            optionNum: idx + 1,
                        }));

                    return {
                        ...q,
                        options: reorderedOptions,
                    };
                }),
            };

            const deletedOptionIdList =
                prevSurveyDetail.questions
                    .find((q) => q.questionNum === questionNum)
                    ?.options?.filter((_, idx) => idx === answerIndex)
                    .map((option) => option.optionId)
                    .filter((optionId) => optionId !== null) || [];

            setDeletedOptionIdList((prev) => {
                const newSet = new Set([...prev, ...deletedOptionIdList]);
                return Array.from(newSet);
            });

            setRefreshKey((prev) => prev + 1);

            return updatedSurveyDetail;
        });
    };

    const addQuestion = () => {
        setSurveyDetail((prevSurveyDetail) => {
            const currentQuestions = prevSurveyDetail.questions || [];
            const num = currentQuestions.length + 1;
            const defaultTypeId = surveyQuestionOptions.find((opt) => opt.codeKrName === '객관식')?.codeId || null;

            return {
                ...prevSurveyDetail,
                questions: [
                    ...currentQuestions,
                    {
                        questionId: 0,
                        questionNum: num,
                        type: defaultTypeId,
                        content: '',
                        options: [],
                        etcYn: 'N',
                        requiredYn: 'N',
                        multiYn: 'N',
                        satisfactionLv: 0,
                        etcYnId: null,
                        deletableFlag: 'Y',
                    } as SurveyDetailOptions,
                ],
            };
        });
    };

    const handleQuestionChange = (questionNum: number, field: string, value: any) => {
        setSurveyDetail((prevSurveyDetail) => ({
            ...prevSurveyDetail,
            questions: prevSurveyDetail.questions.map((question) => {
                if (question.questionNum === questionNum) {
                    const updatedQuestion = { ...question, [field]: value };
                    if (field === 'type') {
                        if (surveyQuestionOptions.find((opt) => opt.codeId === value)?.codeKrName === '객관식') {
                            updatedQuestion.options = [];
                            updatedQuestion.multiYn = 'N';
                            updatedQuestion.etcYn = 'N';
                            updatedQuestion.satisfactionLv = null;
                        } else if (surveyQuestionOptions.find((opt) => opt.codeId === value)?.codeKrName === '주관식') {
                            updatedQuestion.options = [];
                            updatedQuestion.multiYn = 'N';
                            updatedQuestion.etcYn = 'N';
                            updatedQuestion.satisfactionLv = null;
                        } else if (surveyQuestionOptions.find((opt) => opt.codeId === value)?.codeKrName === '만족도') {
                            updatedQuestion.options = [];
                            updatedQuestion.multiYn = 'N';
                            updatedQuestion.etcYn = 'N';
                            updatedQuestion.satisfactionLv = 5;
                        }
                    }

                    return updatedQuestion;
                }
                return question;
            }),
        }));
    };

    const deleteQuestion = (questionNum: number) => {
        setSurveyDetail((prevSurveyDetail) => {
            const questionToDelete = prevSurveyDetail.questions.find((q) => q.questionNum === questionNum);

            const updatedQuestions = prevSurveyDetail.questions
                .filter((q) => q.questionNum !== questionNum)
                .map((q, index) => ({
                    ...q,
                    questionNum: index + 1,
                }));

            if (questionToDelete && questionToDelete.questionId != null) {
                setDeletedQuestionIdList((prev) => {
                    const newSet = new Set([...prev, questionToDelete.questionId as number]);
                    return Array.from(newSet);
                });
            }

            return {
                ...prevSurveyDetail,
                questions: updatedQuestions,
            };
        });

        setRefreshKey((prev) => prev + 1);
    };

    const handleGuideText = async () => {
        try {
            const response = await getSurvey({
                surveyId: surveyId,
            });

            setSurveyName(response.surveyName);
            setGuideTextForPreview(response.guideText);
        } catch (error) {
            console.log('Error get survey:', error);
        }
    };

    const handleDownloadSurveyStatistic = async (row: SurveysItem) => {
        setIsLoading(true);
        try {
            const csvResponse = await getSurveyStatistic({
                surveyId: row.surveyId,
                startDate: format(startDate, 'yyyy-MM-dd'),
                endDate: format(endDate, 'yyyy-MM-dd'),
            });
            const csvData = csvResponse.blob;
            let fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = `설문조사 통계 데이터_${row.surveyName}.csv`;
            }
            const blob = new Blob([csvData], { type: 'application/octet-stream' });
            
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = fileName;
            link.click();
            window.URL.revokeObjectURL(link.href);
            
        } catch (error) {
            console.log('Error get survey statistic:', error);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchSurveyData(page);
    }, [page]);

    useEffect(() => {}, [surveyDetail, refreshKey]);

    const handleSearch = () => {
        fixedFilters = {
            activeFlag: filters.activeFlag,
            category: filters.category,
            surveyName: filters.surveyName,
        };

        if (page === 1) {
            fetchSurveyData(page);
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        fixedFilters.activeFlag = '';
        fixedFilters.category = '';
        setPage(1);
        fetchSurveyData(page);
    };

    useEffect(() => {
        fetchSurveyData(page);
    }, [page, fixedFilters.activeFlag, fixedFilters.category]);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'categoryName',
            title: '구분',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'surveyName',
            title: '설문명',
            width: 350,
            textAlign: 'center',
            render: (row: SurveysItem) => (
                <UnderlineButton 
                    className="whitespace-nowrap break-keep text-left"
                    onClick={() => {
                        handleViewClick(row);
                        row.activeFlag === 'N' && setIsEdit(true);
                    }}
                    text={row.surveyName}
                />
            ),
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 125,
            textAlign: 'center',
            // render: (row: SurveysItem) => <div>{row.activeFlag === 'Y' ? '활성' : '비활성'}</div>,
        },
        // {
        //     accessor: 'view',
        //     title: '설문문항 입력/수정',
        //     width: 200,
        //     render: (row: SurveysItem) => (
        //         <button type="button" className="tta-btn tta-btn--sm tta-btn-primary mx-auto" onClick={() => handleViewClick(row)}>
        //             수정
        //         </button>
        //     ),
        //     textAlign: 'center',
        // },
        {
            accessor: 'download',
            title: '통계 데이터',
            width: 200,
            render: (row: SurveysItem) => (
                <button type="button" className="tta-btn tta-btn--sm tta-btn-secondary mx-auto" onClick={() => handleStatisticModalOpen(row)}>
                    다운로드
                </button>
            ),
            textAlign: 'center',
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row: SurveysItem) => (
                <div className="flex justify-center gap-2">
                    {/* <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setSurveyIdDel(row.surveyId);
                            setIsDeleteModalOpen(true);
                        }}
                    /> */}
                    <EditButton text="수정" onClick={() => openEditDialog(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<SurveysItem>[];

    useEffect(() => {
        if (isEdit) {
            reset(formData);
        }
    }, [formData]);

    const tempToolTip = () => {
        alert("통계 데이터 다운로드 기능은 API 개발 후 기능 추가 예정입니다.");
    };

    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={openAddDialog} />}>
                    <ButtonFilter
                        label="구분"
                        value={filters.category}
                        options={[
                            { label: '전체', value: '' },
                            ...surveyCategory.map((item) => ({ label: item.codeKrName, value: item.codeId })),
                        ]}
                        onChange={(value) => {
                            setPage(1);
                            setFilters({ ...filters, category: value });
                            fixedFilters.category = value;
                        }}
                        // onChangeComplete={() => fetchSurveyData(page)}
                    />

                    <ButtonFilter
                        label="활성 여부"
                        value={filters.activeFlag}
                        options={[...activeflags.map((item) => ({ label: item.title, value: item.accessor }))]}
                        onChange={(value) => {
                            setPage(1);
                            setFilters({ ...filters, activeFlag: value });
                            fixedFilters.activeFlag = value;
                        }}
                        // onChangeComplete={() => fetchSurveyData(page)}
                    />

                    <TextFilter label="설문명" value={filters.surveyName} onChange={(value) => setFilters({ ...filters, surveyName: value })} placeholder="설문명 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDialog}
                        onClose={() => {
                            handleCancelSurvey();
                        }}
                        className="relative z-50"
                    >
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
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
                                        <ModalCloseButton handleCloseModal={handleCancelSurvey} />

                                        <ModalTitle title={isEdit ? '설문조사 상세' : '설문조사 등록'} />

                                        <div className="">
                                            <>
                                                <form onSubmit={onSubmit}>
                                                    <FormField.Select
                                                        label="구분"
                                                        name="category"
                                                        // placeholder="구분 선택"
                                                        options={surveyCategory.map((code) => ({
                                                            label: code.codeKrName,
                                                            value: code.codeId,
                                                        }))}
                                                        value={formData.category}
                                                        onChange={(value) => {
                                                            const selectedCategory = Number(value);
                                                            setValue('category', selectedCategory, { shouldValidate: true });
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                categoryName: surveyCategory.find((code) => code.codeId === selectedCategory)?.codeKrName || '',
                                                                category: selectedCategory,
                                                            }));

                                                            setCategory(selectedCategory);
                                                        }}
                                                        error={errors.category?.message}
                                                        required
                                                    />

                                                    <FormField.Input
                                                        label="설문명"
                                                        id="surveyName"
                                                        value={formData.surveyName}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('surveyName', e.target.value);
                                                        }}
                                                        required
                                                        maxLength={200}
                                                        error={errors.surveyName?.message}
                                                    />
                                                    
                                                    <FormField.TextArea
                                                        label="안내 문구"
                                                        id="guideText"
                                                        value={formData.guideText}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('guideText', e.target.value);
                                                        }}
                                                        required
                                                        maxLength={1000}
                                                        error={errors.guideText?.message}
                                                    />

                                                    <FormField.Radio
                                                        label="활성화 여부"
                                                        name="activeFlag"
                                                        options={[
                                                            { label: '활성화', value: 'Y' },
                                                            { label: '비활성화', value: 'N' },
                                                        ]}
                                                        value={formData.activeFlag as 'Y' | 'N'}
                                                        onChange={(value) => {
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                activeFlag: value,
                                                            }));
                                                        }}
                                                        error={errors.activeFlag?.message}
                                                    />

                                                    <div className="mt-4 flex justify-end gap-2">
                                                        <ListFormButton type="button" onClick={handleCancelSurvey} text={isEdit ? '목록' : '취소'} />
                                                        {isEdit ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                    </div>
                                                </form>
                                            </>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={viewer} as={Fragment}>
                    <Dialog as="div" open={viewer} onClose={handleCloseView} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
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
                                        <ModalCloseButton handleCloseModal={handleCloseView} />

                                        <ModalTitle title={surveyName} />

                                        <div className="">
                                            {/* <form onSubmit={onSubmit}> */}
                                            <div>
                                                <div className="overflow-y-auto">
                                                    {Array.isArray(surveyDetail.questions) &&
                                                        surveyDetail.questions
                                                            .sort((a, b) => a.questionNum - b.questionNum)
                                                            .map((question) => (
                                                                <div
                                                                    key={`${question.questionNum}-${refreshKey}`}
                                                                    className="mb-6 overflow-x-auto text-nowrap rounded-md border border-gray-300 p-4 shadow-sm"
                                                                >
                                                                    <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                                                        <label className="min-w-[6.25rem] shrink-0 pt-2">질문 {question.questionNum}</label>
                                                                        <div className="flex grow flex-col">
                                                                            <input
                                                                                type="text"
                                                                                className={`form-input ${errors[`questions[${question.questionNum - 1}].content`] ? 'border-red-500' : ''} } `}
                                                                                value={question.content || ''}
                                                                                onChange={(e) => handleQuestionChange(question.questionNum, 'content', e.target.value)}
                                                                                placeholder={
                                                                                    (surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName || '') + ' 질문을 입력하세요'
                                                                                }
                                                                            />
                                                                            {errors[`questions[${question.questionNum - 1}].content`] && (
                                                                                <p className="mt-1 text-sm text-red-500">{errors[`questions[${question.questionNum - 1}].content`]}</p>
                                                                            )}
                                                                        </div>
                                                                        {(surveyDetail.updatableFlag === 'Y' && question.deletableFlag === 'Y') ? (
                                                                            <button type="button" className="text-red-500 hover:underline md:pt-2" onClick={() => deleteQuestion(question.questionNum)}>
                                                                                X
                                                                            </button>
                                                                        ) : (
                                                                            <div className="text-red-500 hover:underline md:pt-2">
                                                                                &nbsp;&nbsp;
                                                                            </div>
                                                                        )}
                                                                    </div>

                                                                    <div className={`mb-4 items-start gap-4 sm:flex`}>
                                                                        <label className="min-w-[6.25rem] shrink-0">질문 유형</label>
                                                                        <div className="flex grow flex-col">
                                                                            <div className="flex gap-4">
                                                                                {surveyQuestionOptions.map((option) => (
                                                                                    <label key={option.codeId} className="tta-radio">
                                                                                        {option.codeKrName}
                                                                                        <input
                                                                                            type="radio"
                                                                                            name={`questionType-${question.questionNum}`}
                                                                                            value={option.codeId}
                                                                                            checked={question.type === option.codeId}
                                                                                            onChange={(e) => handleQuestionChange(question.questionNum, 'type', option.codeId)}
                                                                                            disabled={surveyDetail.updatableFlag === 'N' || question.deletableFlag === 'N'}
                                                                                        />
                                                                                        <span className="tta-radio--checkmark"></span>
                                                                                    </label>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName == '만족도' && (
                                                                        <div className="mb-4 items-start gap-4 sm:flex">
                                                                            <label className="min-w-[6.25rem] shrink-0 pt-2">만족도 수준</label>
                                                                            <div className="flex grow flex-col gap-4">
                                                                                <select
                                                                                    className="form-select"
                                                                                    value={question.satisfactionLv ?? 5}
                                                                                    onChange={(e) => handleQuestionChange(question.questionNum, 'satisfactionLv', Number(e.target.value))}
                                                                                    disabled={surveyDetail.updatableFlag === 'N'}
                                                                                >
                                                                                    <option value={5}>5</option>
                                                                                    <option value={10}>10</option>
                                                                                </select>
                                                                            </div>
                                                                            <div className="text-red-500 hover:underline">
                                                                                &nbsp;&nbsp;
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    {surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName == '객관식' && (
                                                                        <>
                                                                            <div className="mb-4 items-start gap-4 sm:flex">
                                                                                <label className="min-w-[6.25rem] shrink-0 pt-2">답변 선택지</label>
                                                                                <div className="flex grow flex-col gap-2">
                                                                                    {question.options &&
                                                                                        question.options?.map((option, index) => (
                                                                                            <div key={`${option.optionId}-${refreshKey}`} className="flex flex-col gap-1">
                                                                                                <div className="flex items-center gap-4">
                                                                                                    <input
                                                                                                        type="text"
                                                                                                        className={`form-input rounded-md border p-2 ${
                                                                                                            errors[`questions[${question.questionNum - 1}].options[${index}].content`]
                                                                                                                ? 'border-red-500'
                                                                                                                : ''
                                                                                                        }`}
                                                                                                        value={option.content || ''}
                                                                                                        onChange={(e) => handleAnswerChange(question.questionNum, index, e.target.value)}
                                                                                                        placeholder={`선택지 ${index + 1}`}
                                                                                                    />
                                                                                                    {(surveyDetail.updatableFlag === 'Y') ? (
                                                                                                        <button
                                                                                                            type="button"
                                                                                                            className="text-red-500 hover:underline"
                                                                                                            onClick={() => deleteAnswer(question.questionNum, index)}
                                                                                                        >
                                                                                                            X
                                                                                                        </button>
                                                                                                    ) : (
                                                                                                        <div className="text-red-500 hover:underline">
                                                                                                            &nbsp;&nbsp;
                                                                                                        </div>
                                                                                                    )}
                                                                                                </div>
                                                                                                {errors[`questions[${question.questionNum - 1}].options[${index}].content`] && (
                                                                                                    <p className="mt-1 text-sm text-red-500">
                                                                                                        {errors[`questions[${question.questionNum - 1}].options[${index}].content`]}
                                                                                                    </p>
                                                                                                )}
                                                                                            </div>
                                                                                        ))}
                                                                                    {question.etcYn === 'Y' && (
                                                                                        <div className="flex items-center gap-4">
                                                                                            <input
                                                                                                type="text"
                                                                                                className="form-input bg-gray-100"
                                                                                                value={'기타 답변 (직접 입력)'}
                                                                                                onChange={(e) => handleQuestionChange(question.questionNum, 'etcYnContent', e.target.value)}
                                                                                                placeholder={`기타 답변`}
                                                                                                disabled
                                                                                            />
                                                                                            {(surveyDetail.updatableFlag === 'Y') ? (
                                                                                                <button
                                                                                                    type="button"
                                                                                                    className="text-red-500 hover:underline"
                                                                                                    onClick={() => handleQuestionChange(question.questionNum, 'etcYn', 'N')}
                                                                                                >
                                                                                                    X
                                                                                                </button>
                                                                                            ) : (
                                                                                                <div className="text-red-500 hover:underline">
                                                                                                    &nbsp;&nbsp;
                                                                                                </div>
                                                                                            )}
                                                                                        </div>
                                                                                    )}
                                                                                    {surveyDetail.updatableFlag === 'Y' && (
                                                                                        <div className="flex items-center gap-4">
                                                                                            <SecondaryButton text="+ 답변 추가" onClick={() => addAnswer(question.questionNum)} />
                                                                                        </div>
                                                                                    )}
                                                                                    <div className="mb-2 items-start gap-4 sm:flex">
                                                                                        <label className="">
                                                                                            <input
                                                                                                type="checkbox"
                                                                                                className={`form-checkbox 
                                                                                                    disabled:cursor-not-allowed 
                                                                                                    text-blue-500
                                                                                                    checked:bg-blue-500 
                                                                                                    checked:disabled:bg-gray-500 
                                                                                                    checked:disabled:border-gray-500
                                                                                                `}
                                                                                                checked={question.etcYn === 'Y'}
                                                                                                disabled={surveyDetail.updatableFlag === 'N'}
                                                                                                onChange={(e) => handleQuestionChange(question.questionNum, 'etcYn', e.target.checked ? 'Y' : 'N')}
                                                                                            />
                                                                                            <span className="font-semibold">기타 답변 (직접 입력) 추가</span>
                                                                                        </label>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </>
                                                                    )}

                                                                    <div className={`mb-4 items-start gap-4 sm:flex`}>
                                                                        <label className="min-w-[6.25rem] shrink-0">기타 옵션</label>
                                                                        <div className="flex grow flex-col">
                                                                            <div className="flex gap-4">
                                                                                {surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName == '객관식' && (
                                                                                    <label className="flex items-start">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className={`form-checkbox 
                                                                                                disabled:cursor-not-allowed 
                                                                                                text-blue-500
                                                                                                checked:bg-blue-500 
                                                                                                checked:disabled:bg-gray-500 
                                                                                                checked:disabled:border-gray-500
                                                                                            `}
                                                                                            checked={question.multiYn === 'Y'}
                                                                                            disabled={surveyDetail.updatableFlag === 'N'}
                                                                                            onChange={(e) => handleQuestionChange(question.questionNum, 'multiYn', e.target.checked ? 'Y' : 'N')}
                                                                                        />
                                                                                        <span>복수 선택 허용</span>
                                                                                    </label>
                                                                                )}
                                                                                <label className="flex items-start">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className={`form-checkbox 
                                                                                            disabled:cursor-not-allowed 
                                                                                            text-blue-500
                                                                                            checked:bg-blue-500 
                                                                                            checked:disabled:bg-gray-500 
                                                                                            checked:disabled:border-gray-500
                                                                                        `}
                                                                                        checked={question.requiredYn === 'Y'}
                                                                                        disabled={surveyDetail.updatableFlag === 'N'}
                                                                                        onChange={(e) => handleQuestionChange(question.questionNum, 'requiredYn', e.target.checked ? 'Y' : 'N')}
                                                                                    />
                                                                                    <span>필수 응답</span>
                                                                                </label>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                </div>

                                                <div className="mt-4 flex justify-end gap-2">
                                                    <ListFormButton
                                                        type="button"
                                                        onClick={() => {
                                                            setSurveyPreviewModal(false);
                                                            setViewer(false);
                                                        }}
                                                        text="목록"
                                                    />
                                                    <SecondaryFormButton
                                                        type="button"
                                                        onClick={() => {
                                                            handleGuideText();
                                                            setSurveyPreviewModal(true);
                                                        }}
                                                        text="미리보기"
                                                    />
                                                    {isEdit && (
                                                        <SecondaryFormButton
                                                            type="button"
                                                            onClick={() => {
                                                                addQuestion();
                                                            }}
                                                            text="질문추가"
                                                        />
                                                    )}
                                                    {/* {isEdit ? <UpdateFormButton type="submit" text="수정" /> : <CreateFormButton type="submit" text="등록" />} */}
                                                    {/* {isEdit ? <UpdateFormButton type="button" text="수정" onClick={() => {
                                                        handleUpdateDetailSurvey();
                                                    }} /> : <CreateFormButton type="button" text="등록" onClick={() => {
                                                        handleUpdateDetailSurvey();
                                                    }} />} */}
                                                    {isEdit && (
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="수정"
                                                            onClick={() => {
                                                                handleUpdateDetailSurvey();
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                                {/* </form> */}
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={surveypreviewModal} as={Fragment}>
                    <Dialog as="div" open={surveypreviewModal} onClose={() => setSurveyPreviewModal(false)} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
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
                                        <ModalCloseButton handleCloseModal={() => setSurveyPreviewModal(false)} />

                                        <div className="py-4 text-center text-2xl font-bold ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">미리보기</div>
                                        <div className="flex h-[calc(100vh-200px)] flex-col">
                                            <div className="flex flex-col gap-4 overflow-y-auto p-[15px]">
                                                <h2 className="flex items-center px-2.5 text-[32px] font-semibold leading-none tracking-tight text-[#0053a0]">{surveyName}</h2>
                                                {Array.isArray(surveyDetail.questions) &&
                                                    surveyDetail.questions
                                                        .sort((a, b) => a.questionNum - b.questionNum)
                                                        .map((question) => (
                                                            <form key={`${question.questionNum}-${refreshKey}`} className="rounded-lg border border-[#f3f4f5;] p-6 shadow-md">
                                                                <div className="flex items-center justify-between gap-5 text-[19px] sm:flex md:gap-10">
                                                                    <label className="mb-0 flex w-full font-normal">
                                                                        {question.questionNum}. {question.content}
                                                                    </label>
                                                                </div>

                                                                {surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName == '객관식' && (
                                                                    <div className="flex items-center justify-between gap-5 py-2.5 sm:flex md:gap-10">
                                                                        <div className="flex w-full flex-col gap-[5px] text-[17px]">
                                                                            {question.options &&
                                                                                question.options.map((option) => (
                                                                                    <label key={`${option.optionId}-${refreshKey}`} className="mb-0 flex items-center gap-2 font-normal">
                                                                                        <input
                                                                                            type={`${question.multiYn === 'Y' ? 'checkbox' : 'radio'}`}
                                                                                            className={`${
                                                                                                question.multiYn === 'Y' ? 'rounded-sm' : 'rounded-full'
                                                                                            } h-[13px] w-[13px] cursor-pointer appearance-none border border-[#8a949a] bg-white disabled:cursor-not-allowed`}
                                                                                            name={`questionType-${question.questionNum}`}
                                                                                            disabled
                                                                                        />
                                                                                        {/* <span>{option.num}. {option.content}</span> */}
                                                                                        <span>{option.content}</span>
                                                                                    </label>
                                                                                ))}
                                                                            {question.etcYn === 'Y' && (
                                                                                <div className="flex items-center gap-2">
                                                                                    <input
                                                                                        type="radio"
                                                                                        className={`${
                                                                                            question.multiYn === 'Y' ? 'rounded-sm' : 'rounded-full'
                                                                                        } h-[13px] w-[13px] cursor-pointer appearance-none border border-[#8a949a] bg-white disabled:cursor-not-allowed`}
                                                                                        name={`questionType-${question.questionNum}`}
                                                                                        disabled
                                                                                    />
                                                                                    <label className="m-0 font-normal">기타 답변</label>
                                                                                    <input type="text" className="flex-1 rounded-lg border border-[#8a949a] bg-white px-1.5 py-0.5" disabled />
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                )}

                                                                {surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName == '주관식' && (
                                                                    <div className="gap-5 py-2.5 sm:flex md:gap-10">
                                                                        <textarea
                                                                            className="w-full appearance-none rounded-lg border border-[#8a949a] bg-white p-2.5"
                                                                            placeholder=""
                                                                            value={''}
                                                                            disabled
                                                                        />
                                                                    </div>
                                                                )}

                                                                {surveyQuestionOptions.find((option) => option.codeId === question.type)?.codeKrName == '만족도' && (
                                                                    <div className="py-2.5">
                                                                        <div className="flex w-full items-center justify-between">
                                                                            {/* <span className="text-sm text-gray-500">매우 불만족</span> */}
                                                                            <div className="flex w-full flex-col gap-1 border-gray-200">
                                                                                <div className="grid grid-cols-10">
                                                                                    {Array.from({ length: question.satisfactionLv || 10 }, (_, i) => (
                                                                                        <div key={i + 1} className="relative flex flex-col items-start justify-center">
                                                                                            {i !== (question.satisfactionLv ?? 0) - 1 && (
                                                                                                <div className="absolute top-1/2 h-[3px] w-full bg-[#8a949a]" />
                                                                                            )}
                                                                                            <input
                                                                                                type="radio"
                                                                                                name={`rating-${question.questionNum}`}
                                                                                                disabled
                                                                                                className={`${
                                                                                                    i === (question.satisfactionLv || 10) - 1
                                                                                                        ? 'border-[#0053a0] bg-[#0053a0]'
                                                                                                        : 'border-[#8a949a] bg-[#8a949a]'
                                                                                                } h-6 w-6 appearance-none
                                                                                                     rounded-full border opacity-100`}
                                                                                            />
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                                <div className="grid grid-cols-10">
                                                                                    {Array.from({ length: question.satisfactionLv || 10 }, (_, i) => (
                                                                                        <div key={i + 1} className="flex w-6 flex-col items-center justify-center">
                                                                                            <span className="text-center text-body-xs">{i + 1}</span>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                                {/* {Array.from({ length: question.satisfactionLv || 10 }, (_, i) => (
                                                                                    <div
                                                                                        key={i}
                                                                                        className="flex flex-col items-center"
                                                                                        style={{ flex: `0 0 ${100 / (question.satisfactionLv || 10)}%` }}
                                                                                    >
                                                                                        <span className="text-sm">{i + 1}</span>
                                                                                        <input
                                                                                            type="radio"
                                                                                            className="form-radio mt-1"
                                                                                            name={`rating-${question.questionNum}`}
                                                                                            value={i + 1}
                                                                                            disabled
                                                                                        />
                                                                                    </div>
                                                                                ))} */}
                                                                            </div>

                                                                            {/* <span className="text-sm text-gray-500">매우 만족</span> */}
                                                                        </div>
                                                                    </div>
                                                                )}

                                                                {/* <div className="flex flex-col">
                                                                    {question.multiYn === 'Y' && <span className="mt-1 text-xs text-gray-500">* 중복허용</span>}
                                                                    {question.requiredYn === 'Y' && <span className="mt-2 text-xs text-gray-500">* 필수 응답</span>}
                                                                </div> */}
                                                            </form>
                                                        ))}
                                                <hr className="border-b border-[#f3f4f5]"></hr>

                                                <div className="mt-2.5 flex justify-center text-[13px] text-[#222]">
                                                    <span>{guideTextForPreview}</span>
                                                </div>
                                            </div>

                                            <div className="sticky bottom-0 mt-auto border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                                                <div className="flex flex-col items-center justify-center sm:flex-row">
                                                    <ListFormButton type="button" onClick={() => setSurveyPreviewModal(false)} text="닫기" />
                                                </div>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={statisticModalOpen} as={Fragment}>
                    <Dialog as="div" open={statisticModalOpen} onClose={handleStatisticModalClose} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                        >
                            <div className="fixed inset-0 bg-[black]/60" />
                        </Transition.Child>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center px-4 py-8">
                                <Dialog.Panel className="panel w-full max-w-[40rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleStatisticModalClose} />
                                    <ModalTitle title={'통계 데이터 다운로드'} />


                                    <div className="flex flex-col gap-4 ">
                                        <div className="flex gap-3 items-center">
                                            <span>기간 설정</span>
                                            <DatePicker className="w-32" value={startDate.toISOString()} onChange={(date) => setStartDate(date)} />
                                            <span>~</span>
                                            <DatePicker className="w-32" value={endDate.toISOString()} onChange={(date) => setEndDate(date)} />
                                        </div>
                                        <div className="flex flex-col items-center justify-end sm:flex-row gap-2 mt-4">
                                            <ListFormButton type="button" onClick={handleStatisticModalClose} text="닫기" />
                                            <DownloadFormButton type="button" onClick={handleDownloadStatistic} text="다운로드" />
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateSurvey} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateSurvey} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteSurvey} type="delete" />

                <CheckModal isOpen={isCreateDetailModalOpen} onClose={() => setIsCreateDetailModalOpen(false)} onConfirm={handleUpdateDetailSurvey} type="create" />
                <CheckModal isOpen={isUpdateDetailModalOpen} onClose={() => setIsUpdateDetailModalOpen(false)} onConfirm={handleUpdateDetailSurvey} type="update" />

                <LoadingDialog isLoading={isLoading} />
            </div>
        </>
    );
};

export default SurveyManager;
