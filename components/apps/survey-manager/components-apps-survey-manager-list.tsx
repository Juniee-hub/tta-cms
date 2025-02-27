'use client';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { SurveysItem } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import { SurveyDetail, SurveyDetailOptions } from '@/types/icts/types';
import { z } from 'zod';
import { CreateCmsSurveySchema, UpdateCmsSurveyDetailSchema, UpdateCmsSurveySchema } from '@/types/apps/survey-manager/schema';

const defaultFormData = {
    surveyId: 0,
    title: '',
    activeFlag: 'N',
    guideText: '',
    category: 0,
    categoryName: '',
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
    const { getSurveys, getSurvey, postDeleteSurvey, postUpdateSurvey, postCreateSurvey, getSurveyCategory,
                postCreateSurveyDetail, postUpdateSurveyDetail, getSurveyQuestionOptions, getSurveyDetail} = useApiPortals();


    const [formData, setFormData] = useState(defaultFormData);
    const [surveyId, setSurveyId] = useState<number>(0);
    const [surveyDetail, setSurveyDetail] = useState<SurveyDetail>(defaultSurveyDetail);
    const [deletedQuestionIdList, setDeletedQuestionIdList] = useState<number[]>([]);
    const [deletedOptionIdList, setDeletedOptionIdList] = useState<number[]>([]);

    const [surveyName, setSurveyName] = useState('');
    const [guideTextForPreview, setGuideTextForPreview] = useState('');
    const [surveypreviewModal, setSurveyPreviewModal] = useState(false);
    const [surveyCategory, setSurveyCategory] = useState<any>([
        {
            codeId: '',
            codeKrName: '전체',
        },
    ]);
    const [surveyQuestionOptions, setSurveyQuestionOptions] = useState<any>([]);

    const [refreshKey, setRefreshKey] = useState(0);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    const field = e.path
                        .map((part) => (typeof part === "number" ? `[${part}]` : `.${part}`))
                        .join("")
                        .replace(/^\./, "");
                    acc[field] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
            }
            return false;
        }
    };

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
            console.error('Error fetching board data:', error);
        }
    };

    const getSurveryCategory = async () => {
        const request = {
            upCodeId: 22,
        };

        try {
            const response = await getSurveyCategory(request);
            setSurveyCategory((prev) => [...prev, ...response]);
        } catch (error) {
            console.error('Error fetching survey category:', error);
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
            console.error('Error fetching survey question options:', error);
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
                    categoryId = matchingCategory.codeId;
                }
            }

            setFormData({
                ...formData,
                title: response.surveyName,
                surveyId: response.surveyId,
                activeFlag: response.activeFlag,
                guideText: response.guideText || '',
                categoryName: response.categoryName,
                category: categoryId,
            });
        } catch (error) {
            console.error('Error delete board details:', error);
        }
    };

    const handleCreateSurvey = async () => {
        const request = {
            category: category,
            activeFlag: formData.activeFlag,
            surveyName: formData.title || "",
            guideText: formData.guideText || "",
        }

        const isValid = validateForm(CreateCmsSurveySchema, request);
        if (!isValid) return;

        try {
            const response = await postCreateSurvey(request);
        } catch (error) {
            console.error('Error creating survey:', error);
        }
        
        fetchSurveyData(page);
        setFormData(defaultFormData);
        setCategory(defaultFormData.category)
        setShowDialog(false);
    };

    const handleUpdateSurvey = async () => {
        const request = {
            surveyId: surveyId,
            category: category?category:formData.category,
            activeFlag: formData.activeFlag,
            surveyName: formData.title,
            guideText: formData.guideText,
        }
        const isValid = validateForm(UpdateCmsSurveySchema, request);
        if (!isValid) return;
        try {
            const response = await postUpdateSurvey(request);
        } catch (error) {
            console.error('Error delete survey details:', error);
        }
        fetchSurveyData(page);
        setShowDialog(false);
        setFormData(defaultFormData);
    };

    const handleDeleteSurvey = async (surveyId: number) => {
        setShowDialog(false);
        try {
            const response = await postDeleteSurvey({
                surveyId: surveyId,
            });
        } catch (error) {
            console.error('Error delete survey details:', error);
        }
        fetchSurveyData(page);
        setFormData(defaultFormData);
    };

    const handleCancelSurvey = async () => {
        setShowDialog(false);
        setFormData(defaultFormData);
        setCategory(defaultFormData.category)
        setIsEdit(false);
        setErrors({})
        fetchSurveyData(page);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const openEditDialog = (row: SurveysItem) => {
        setIsEdit(true);
        getSurveyInfo(row.surveyId);
        setFormData({
            ...formData,
            title: row.surveyName,
            surveyId: row.surveyId,
            activeFlag: row.activeFlag,
            guideText: row.guideText || '',
        });
        setShowDialog(true);
    };

    const openAddDialog = () => {
        setIsEdit(false);
        setShowDialog(true);
    };
    const handleChangeActiveFlag = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setFormData((prev) => ({
            ...prev,
            activeFlag: value === '사용' ? 'Y' : 'N',
        }));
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
            setSurveyDetail(defaultSurveyDetail);
            setSurveyId(surveyId);
            const response = await getSurveyDetail(request);
            if (response) {
                setIsEdit(true);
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
                    })),
                };
                setSurveyDetail(formattedResponse);
            } else {
                setIsEdit(false);
                setSurveyDetail(defaultSurveyDetail);
            }
        } catch (error) {
            console.error('Error fetching survey details:', error);
            setSurveyDetail(defaultSurveyDetail);
        }
    };

    const handleViewClick = async (row: SurveysItem) => {
        try {
            await getSurveyDetailInfo(row.surveyId);
            setViewer(true);
        } catch (error) {
            console.error('Error loading survey details:', error);
        }
    };

    const handleCloseView = () => {
        setViewer(false);
        setSurveyDetail(defaultSurveyDetail);
        setDeletedQuestionIdList([]);
        setDeletedOptionIdList([]);
        setIsEdit(false);
        setSurveyId(0);
        setErrors({})
        setRefreshKey(0);
    };

    const handleUpdateDetailSurvey = async () => {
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
            }
            
            const isValid = validateForm(UpdateCmsSurveyDetailSchema, updateList);
            if (!isValid) return;
            
            const response = await postUpdateSurveyDetail({
                updateList: updateList,
                deletedOptionIdList: currentDeletedOptionIds,
                deletedQuestionIdList: deletedQuestionIdList,
            });
        } catch (error) {
            console.error('Error delete survey details:', error);
        }

        setViewer(false);
        setIsEdit(false);
        setSurveyDetail(defaultSurveyDetail);
        setDeletedOptionIdList([]);
        setDeletedQuestionIdList([]);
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
                            updatedQuestion.options = null;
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
            console.error('Error get survey:', error);
        }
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
        fetchSurveyData(page);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchSurveyData(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchSurveyData(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                            />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">구분</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.category}
                                        onChange={(e) => {
                                            setFilters({ ...filters, category: e.target.value });
                                            fixedFilters.category = e.target.value;
                                            fetchSurveyData(page);
                                        }}
                                    >
                                        {surveyCategory.map((col, i) => (
                                            <option key={i} value={col.codeId}>
                                                {col.codeKrName}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">활성 여부</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.activeFlag}
                                        onChange={(e) => {
                                            setFilters({ ...filters, activeFlag: e.target.value });
                                            fixedFilters.activeFlag = e.target.value;
                                            fetchSurveyData(page);
                                        }}
                                    >
                                        {activeflags.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">설문명</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.surveyName}
                                        onChange={(e) => setFilters({ ...filters, surveyName: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="검색어 입력"
                                    />
                                </div>

                                <div className="mt-4 flex justify-end gap-2">
                                    <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleSearch}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="datatables">
                    <DataTable<SurveysItem>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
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
                                accessor: 'activeFlag',
                                title: '활성 여부',
                                width: 150,
                                textAlign: 'center',
                                render: (row: SurveysItem) => <div>{row.activeFlag === 'Y' ? '활성' : '비활성'}</div>,
                            },
                            {
                                accessor: 'surveyName',
                                title: <div style={{ textAlign: 'center' }}>설문명</div>,
                                width: 350,
                                render: (row: SurveysItem) => (
                                    <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => openEditDialog(row)}>
                                        {row.surveyName}
                                    </div>
                                ),
                                textAlign: 'left',
                            },
                            {
                                accessor: 'view',
                                title: '설문문항 입력/수정',
                                width: 200,
                                render: (row: SurveysItem) => (
                                    <button type="button" className="btn btn-primary mx-auto" onClick={() => handleViewClick(row)}>
                                        수정
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'download',
                                title: '통계 데이터',
                                width: 150,
                                render: () => (
                                    <button type="button" className="btn btn-success mx-auto" onClick={() => setDownload(true)}>
                                        다운로드
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setPage(1);
                                else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setPage(page - 1);
                                else if (control === 'next') setPage(page + 1);
                            },
                        })}
                    />
                    <div className="absolute bottom-8 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialog}>
                            <span>등록</span>
                        </button>
                    </div>
                </div>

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
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    handleCancelSurvey();
                                                }}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="mb-6 text-heading-md font-bold">{isEdit ? '설문조사 상세' : '설문조사 등록'}</div>
                                        <div className="">
                                            <form>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 text-center sm:w-32">
                                                        구분
                                                    </label>
                                                    <div className='w-full'>
                                                    <select 
                                                        className={`form-select ${errors.category?"!border-red-500":""}`}
                                                        value={surveyCategory.find(cat => cat.codeKrName === formData.categoryName)?.codeId || ''} 
                                                        onChange={(e) => {
                                                            const selectedCategory = surveyCategory.find((cat) => cat.codeId === Number(e.target.value));
                                                            setCategory(Number(e.target.value));
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                categoryName: selectedCategory?.codeKrName || '',
                                                                category: selectedCategory?.codeId || null,
                                                            }));
                                                        }}
                                                    >
                                                        {/* <option value='' hidden={true}>구분</option> */}
                                                        {surveyCategory.map((col, i) => (
                                                            <option key={i} value={col.codeId} hidden={col.codeId === ''}>
                                                                {col.codeKrName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {errors.category && <span className="mt-1 text-sm text-red-500">{errors.category}</span>}
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 text-center sm:w-32" htmlFor="title">
                                                        설문명
                                                    </label>
                                                    <div className='w-full'>
                                                    <input id="title" type="text" className={`form-input ${errors.surveyName?"!border-red-500":""}`} placeholder="텍스트 입력폼" value={formData.title} onChange={handleInputChange} />
                                                    {errors.surveyName && <span className="mt-1 text-sm text-red-500">{errors.surveyName}</span>}
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 text-center sm:w-32" htmlFor="guideText">
                                                        안내문구
                                                    </label>
                                                    <div className='w-full'>
                                                    <input id="guideText" type="text" className={`form-input ${errors.guideText?"!border-red-500":""}`} placeholder="텍스트 입력폼" value={formData.guideText || ''} onChange={handleInputChange} />
                                                    {errors.guideText && <span className="mt-1 text-sm text-red-500">{errors.guideText}</span>}
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 text-center sm:w-32">
                                                        활성여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="status"
                                                                value="사용"
                                                                checked={formData.activeFlag === 'Y'}
                                                                onChange={handleChangeActiveFlag}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="status"
                                                                value="미사용"
                                                                checked={formData.activeFlag === 'N'}
                                                                onChange={handleChangeActiveFlag}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex flex-col items-center justify-center sm:flex-row`}>
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={isEdit ? handleUpdateSurvey : handleCreateSurvey}>
                                                        {isEdit ? '수정' : '등록'}
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleCancelSurvey}>
                                                        {isEdit ? '목록' : '취소'}
                                                    </button>
                                                    {isEdit && (
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                            onClick={() => handleDeleteSurvey(formData.surveyId)}
                                                        >
                                                            삭제
                                                        </button>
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
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setViewer(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="py-4 text-center text-2xl font-bold ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">2024년도 로드맵/전략맵 설문조사</div>
                                        <div className="flex flex-col h-[calc(100vh-200px)]">
                                            <div className="flex-1 overflow-y-auto p-5">
                                                {Array.isArray(surveyDetail.questions) && surveyDetail.questions
                                                    .sort((a, b) => a.questionNum - b.questionNum)
                                                    .map((question) => (
                                                        <form
                                                            key={`${question.questionNum}-${refreshKey}`}
                                                            className="overflow-x-auto text-nowrap border border-gray-300 rounded-md p-4 mb-6 shadow-sm"
                                                        >
                                                            <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                <label className="overflow-x-auto w-24 shrink-0 sm:w-32">
                                                                    질문 {question.questionNum}
                                                                </label>
                                                                <div className="flex flex-col w-full">
                                                                    <input
                                                                        type="text"
                                                                        className={`form-input border p-2 rounded-md ${errors[`questions[${question.questionNum - 1}].content`]?"border-red-500":""}`}
                                                                        value={question.content || ""}
                                                                        onChange={(e) =>
                                                                            handleQuestionChange(question.questionNum, "content", e.target.value)
                                                                        }
                                                                        placeholder={
                                                                            (surveyQuestionOptions.find(
                                                                                (option) => option.codeId === question.type
                                                                            )?.codeKrName || "") + " 질문을 입력하세요"
                                                                        }
                                                                    />
                                                                    {errors[`questions[${question.questionNum - 1}].content`] && (
                                                                        <p className="text-red-500 text-sm mt-1">
                                                                            {errors[`questions[${question.questionNum - 1}].content`]}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                                {surveyDetail.updatableFlag === "Y" && (
                                                                    <button
                                                                        type="button"
                                                                        className="text-red-500 hover:underline"
                                                                        onClick={() => deleteQuestion(question.questionNum)}
                                                                    >
                                                                        X
                                                                    </button>
                                                                )}
                                                            </div>


                                                            <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                <label className="w-24 shrink-0 sm:w-32">질문 유형</label>
                                                                <div className="flex items-center gap-4 w-full">
                                                                    <label className="flex items-center gap-2">
                                                                        <input
                                                                            type="radio"
                                                                            className={`form-radio disabled:cursor-not-allowed ${
                                                                                surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "객관식" && surveyDetail.updatableFlag === 'N' 
                                                                                    ? 'disabled:opacity-70 disabled:border-gray-500 disabled:bg-gray-500'
                                                                                    : ''
                                                                            }`}
                                                                            name={`questionType-${question.questionNum}`}
                                                                            // checked={question.type === 1}
                                                                            checked={surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "객관식"}
                                                                            // onChange={() => handleQuestionChange(question.num, 'type', 1)}
                                                                            onChange={() => handleQuestionChange(question.questionNum, 'type', surveyQuestionOptions.find(option => option.codeKrName == "객관식")?.codeId)}
                                                                            disabled={surveyDetail.updatableFlag === 'N'}
                                                                        />
                                                                        <span>객관식</span>
                                                                    </label>
                                                                    <label className="flex items-center gap-2">
                                                                        <input
                                                                            type="radio"
                                                                            className={`form-radio disabled:cursor-not-allowed ${
                                                                                surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "주관식" && surveyDetail.updatableFlag === 'N' 
                                                                                    ? 'disabled:opacity-70 disabled:border-gray-500 disabled:bg-gray-500'
                                                                                    : ''
                                                                            }`}
                                                                            name={`questionType-${question.questionNum}`}
                                                                            // checked={question.type === 2}
                                                                            checked={surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "주관식"}
                                                                            // onChange={() => handleQuestionChange(question.num, 'type', 2)}
                                                                            onChange={() => handleQuestionChange(question.questionNum, 'type', surveyQuestionOptions.find(option => option.codeKrName == "주관식")?.codeId)}
                                                                            disabled={surveyDetail.updatableFlag === 'N'}
                                                                        />
                                                                        <span>주관식</span>
                                                                    </label>
                                                                    <label className="flex items-center gap-2">
                                                                        <input
                                                                            type="radio"
                                                                            className={`form-radio disabled:cursor-not-allowed ${
                                                                                surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "만족도" && surveyDetail.updatableFlag === 'N' 
                                                                                    ? 'disabled:opacity-70 disabled:border-gray-500 disabled:bg-gray-500'
                                                                                    : ''
                                                                            }`}
                                                                            name={`questionType-${question.questionNum}`}
                                                                            // checked={question.type === 3}
                                                                            checked={surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "만족도"}
                                                                            // onChange={() => handleQuestionChange(question.num, 'type', 3)}
                                                                            onChange={() => handleQuestionChange(question.questionNum, 'type', surveyQuestionOptions.find(option => option.codeKrName == "만족도")?.codeId)}
                                                                            disabled={surveyDetail.updatableFlag === 'N'}
                                                                        />
                                                                        <span>만족도</span>
                                                                        {/* {question.type === 3 && ( */}
                                                                        {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "만족도" && (
                                                                            <div className="flex items-center gap-2 ml-2">
                                                                                <span className="text-gray-600 text-sm">만족도 수준:</span>
                                                                                <select
                                                                                    className="form-select ml-2 w-20"
                                                                                    value={question.satisfactionLv ?? 5}
                                                                                    onChange={(e) => handleQuestionChange(question.questionNum, 'satisfactionLv', e.target.value)}
                                                                                    disabled={surveyDetail.updatableFlag === 'N'}
                                                                                >
                                                                                    <option value={5}>5</option>
                                                                                    <option value={10}>10</option>
                                                                                    {/* <option value={50}>50</option>
                                                                                    <option value={100}>100</option> */}
                                                                                </select>
                                                                            </div>
                                                                        )}
                                                                    </label>
                                                                </div>
                                                            </div>

                                                            {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "객관식" && (
                                                                <>
                                                                    <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                        <label className="w-24 shrink-0 sm:w-32">답변 선택지</label>
                                                                        <div className="flex w-full flex-col gap-4">
                                                                        {question.options &&
                                                                                question.options.map((option, index) => (
                                                                                    <div key={`${option.optionId}-${refreshKey}`} className="flex flex-col gap-1">
                                                                                        <div className="flex items-center gap-2">
                                                                                            <input
                                                                                                type="text"
                                                                                                className={`form-input border p-2 rounded-md ${errors[`questions[${question.questionNum - 1}].options[${index}].content`]?"border-red-500":""}`}
                                                                                                value={option.content || ""}
                                                                                                onChange={(e) =>
                                                                                                    handleAnswerChange(question.questionNum, index, e.target.value)
                                                                                                }
                                                                                                placeholder={`선택지 ${index + 1}`}
                                                                                            />
                                                                                            {surveyDetail.updatableFlag === "Y" && (
                                                                                                <button
                                                                                                    type="button"
                                                                                                    className="text-red-500 hover:underline"
                                                                                                    onClick={() => deleteAnswer(question.questionNum, index)}
                                                                                                >
                                                                                                    X
                                                                                                </button>
                                                                                            )}
                                                                                        </div>
                                                                                        {errors[`questions[${question.questionNum - 1}].options[${index}].content`] && (
                                                                                            <p className="text-red-500 text-sm mt-1">
                                                                                                {errors[`questions[${question.questionNum - 1}].options[${index}].content`]}
                                                                                            </p>
                                                                                        )}
                                                                                    </div>
                                                                                ))}
                                                                            {question.etcYn === 'Y' && (
                                                                                <div className="flex items-center gap-2">
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-input bg-gray-100"
                                                                                        value={"기타 답변 (직접 입력)"}
                                                                                        onChange={(e) => handleQuestionChange(question.questionNum, 'etcYnContent', e.target.value)}
                                                                                        placeholder={`기타 답변`}
                                                                                        disabled
                                                                                    />
                                                                                    {surveyDetail.updatableFlag === 'Y' && (
                                                                                        <button
                                                                                            type="button"
                                                                                            className="text-red-500 hover:underline"
                                                                                            onClick={() => handleQuestionChange(question.questionNum, 'etcYn', 'N')}
                                                                                        >
                                                                                            X
                                                                                        </button>
                                                                                    )}
                                                                                </div>
                                                                            )}
                                                                            {surveyDetail.updatableFlag === 'Y' && (
                                                                                <button
                                                                                    type="button"
                                                                                    className="flex h-8 w-24 items-center justify-center rounded-md bg-success text-l text-white"
                                                                                onClick={() => addAnswer(question.questionNum)}
                                                                                >
                                                                                    + 답변 추가
                                                                                </button>
                                                                            )}
                                                                            <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                                                <label className="flex items-start gap-2">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className={`form-checkbox disabled:cursor-not-allowed ${
                                                                                            question.etcYn === 'Y' && surveyDetail.updatableFlag === 'N' 
                                                                                                ? 'disabled:opacity-70 disabled:border-gray-500 disabled:bg-gray-500'
                                                                                                : ''
                                                                                        }`}
                                                                                        checked={question.etcYn === 'Y'}
                                                                                        disabled={surveyDetail.updatableFlag === 'N'}
                                                                                        onChange={(e) => handleQuestionChange(question.questionNum, 'etcYn', e.target.checked ? 'Y' : 'N')}
                                                                                    />
                                                                                    <span>기타 답변 (직접 입력) 추가</span>
                                                                                </label>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </>
                                                            )}

                                                            <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                                <label className="w-24 shrink-0 sm:w-32">기타 옵션</label>
                                                                <div className="flex items-center gap-5">
                                                                    <div className="flex flex-col gap-2">
                                                                        {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "객관식" && (
                                                                                <label className="flex items-start gap-2">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className={`form-checkbox disabled:cursor-not-allowed ${
                                                                                            question.multiYn === 'Y' && surveyDetail.updatableFlag === 'N' 
                                                                                                ? 'disabled:opacity-70 disabled:border-gray-500 disabled:bg-gray-500'
                                                                                                : ''
                                                                                        }`}
                                                                                        checked={question.multiYn === 'Y'}
                                                                                        disabled={surveyDetail.updatableFlag === 'N'}
                                                                                        onChange={(e) => handleQuestionChange(question.questionNum, 'multiYn', e.target.checked ? 'Y' : 'N')}
                                                                                    />
                                                                                    <span>복수 선택 허용</span>
                                                                                </label>
                                                                            )}
                                                                        <label className="flex items-start gap-2">
                                                                            <input
                                                                                type="checkbox"
                                                                                className={`form-checkbox disabled:cursor-not-allowed ${
                                                                                    question.requiredYn === 'Y' && surveyDetail.updatableFlag === 'N' 
                                                                                        ? 'disabled:opacity-70 disabled:border-gray-500 disabled:bg-gray-500'
                                                                                        : ''
                                                                                }`}
                                                                                checked={question.requiredYn === 'Y'}
                                                                                disabled={surveyDetail.updatableFlag === 'N'}
                                                                                onChange={(e) => handleQuestionChange(question.questionNum, 'requiredYn', e.target.checked ? 'Y' : 'N')}
                                                                            />
                                                                            <span>필수 응답</span>
                                                                        </label>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {/* {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "주관식" && (
                                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32">기타 옵션</label>
                                                                    <label className="flex items-start gap-2">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-checkbox"
                                                                            checked={question.requiredFlag === 'Y'}
                                                                            onChange={(e) => handleQuestionChange(question.num, 'requiredFlag', e.target.checked ? 'Y' : 'N')}
                                                                        />
                                                                        <span>필수 응답</span>
                                                                    </label>
                                                                </div>
                                                            )} */}
                                                        </form>
                                                    ))}
                                                {/* <div className="flex items-center justify-center sm:flex-row pr-4">
                                                    {surveyDetail.updatableFlag === 'Y' && (
                                                        <button type="button" className="btn btn-success mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={addQuestion}>
                                                            질문 추가
                                                        </button>
                                                    )}
                                                </div> */}
                                            </div>
    
                                            
                                            <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-6 border-t border-gray-200 dark:border-gray-700 mt-auto ">
                                                <div className="flex flex-col items-center justify-center sm:flex-row">
                                                    {surveyDetail.updatableFlag === 'Y' && (
                                                        <button type="button" className="btn btn-success mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={addQuestion}>
                                                            질문 추가
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-info mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => { handleGuideText(); setSurveyPreviewModal(true);}}>
                                                        미리보기
                                                    </button>
                                                    {isEdit && (
                                                        <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleUpdateDetailSurvey}>
                                                            수정
                                                        </button>
                                                    )}
                                                    {!isEdit && (
                                                        // <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleCreateDetailSurvey}>
                                                        <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleUpdateDetailSurvey}>
                                                            등록
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => { setSurveyPreviewModal(false); setViewer(false); setErrors({})}}>
                                                        목록
                                                    </button>
                                                </div>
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
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setSurveyPreviewModal(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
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
                                                    <button type="button" className="btn btn-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setSurveyPreviewModal(false)}>
                                                        닫기
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </>
    );
};

export default SurveyManager;
