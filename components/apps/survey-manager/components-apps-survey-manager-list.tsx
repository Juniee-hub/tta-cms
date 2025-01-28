'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { SurveysItem } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { set } from 'lodash';
import { Calendar } from 'lucide-react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

interface SurveyDetail {
    questionId: number | null;
    num: number;
    type: number;
    content: string;
    surveyOptionList: SurveyOptionList[] | null;
    isMultipleChoice?: boolean | null;
    isRequired?: boolean | null;
    isOtherEnabled?: boolean | null;
    satisfactionLv?: number | null;
}

interface SurveyOptionList {
    optionId: number | null;
    num: number;
    content: string;
}

// Interface cho update survey detail
interface SurveyUpdateDetail {
    questionId: number;
    num: number;
    type: number;
    content: string;
    optionUpdateDetails: OptionUpdateDetail[] | null;
}

interface OptionUpdateDetail {
    optionId: number | null;
    num: number;
    content: string;
}

interface SurveyQuestion {
    num: number;
    content: string;
    type: 1 | 2 | 3;
    surveyOptionList: surveyOptionList[];
    satisfactionLevel: number;
    answers?: string[] | null;
    isMultipleChoice?: boolean | null;
    isRequired?: boolean | null;
    isOtherEnabled?: boolean | null;
    textAnswer?: string | null;
    satisfactionLv?: number | null;
    selectedRating?: number | null;
}

interface surveyOptionList {
    optionId: number;
    num: number;
    content: string;
}

const SurveyManager = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<SurveysItem[]>([]);
    const [showDialog, setShowDialog] = useState(false);
    const [download, setDownload] = useState(false);
    const [viewer, setViewer] = useState(false);
    const [review, setReview] = useState(false);
    const [finalapply, setFinalapply] = useState(false);
    // const [selectedRow, setSelectedRow] = useState<SurveysItem | null>(null);
    // const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    // const [file, setFile] = useState<any>(null);
    // const [selectedStatus, setSelectedStatus] = useState<string>('사용');
    const [isEdit, setIsEdit] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [organizationType, setOrganizationType] = useState('');
    const [customOrganization, setCustomOrganization] = useState('');
    const [usagePurpose, setUsagePurpose] = useState<string[]>([]);
    const [customPurpose, setCustomPurpose] = useState('');
    const [improvementSuggestions, setImprovementSuggestions] = useState('');
    const [satisfaction, setSatisfaction] = useState(5);
    const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(undefined);
    const [selectedEndDate, setSelectedEndDate] = useState<Date | undefined>(undefined);
    const startPickrRef = useRef(null);
    const endPickrRef = useRef(null);
    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });
    const [category, setCategory] = useState<number>(1);
    const { getSurveys, getSurvey, postDeleteSurvey, postUpdateSurvey, postCreateSurvey, getSurveyCategory,
                postCreateSurveyDetail, postUpdateSurveyDetail, getSurveyQuestionOptions, getSurveyDetail} = useApiPortals();

    const activeflags = [
        { accessor: '', title: '활성여부' },
        { accessor: 'Y', title: '활성' },
        { accessor: 'N', title: '비활성' },
    ];

    const [categoryType, setCategoryType] = useState<any>(null);
    const [activeFlagType, setActiveFlagType] = useState<any>(null);
    const [searchType, setSearchType] = useState<any>('');
    const [surveyId, setSurveyId] = useState<number>(0);
    const [surveyDetail, setSurveyDetail] = useState<SurveyDetail[]>([]);
    const [surveypreviewModal, setSurveyPreviewModal] = useState(false);
    const [surveyCategory, setSurveyCategory] = useState<any>([]);
    const [surveyQuestionOptions, setSurveyQuestionOptions] = useState<any>([]);

    const [refreshKey, setRefreshKey] = useState(0);

    const fetchSurveyData = async (page: number, categorytype = categoryType, activeflagtype = activeFlagType, searchtype = searchType) => {
        const requestData = {
            category: categorytype === '' ? null : categorytype,
            activeFlag: activeflagtype === '' ? null : activeflagtype,
            surveyName: searchtype === '' ? null : searchtype,
        };

        try {
            const response = await getSurveys(requestData, page - 1, pageSize);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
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
            setSurveyCategory(response);
        } catch (error) {
            console.error('Error fetching survey category:', error);
        }
    }

    useEffect(() => {
        getSurveryCategory();
    }, []);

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
    }

    useEffect(() => {
        getSurveryQuestionOptions();
    }, []);


    const getSurveyInfo = async (surveyId: number) => {

        setSurveyId(surveyId);

        try {
            const response = await getSurvey({
                surveyId: surveyId,
            });

            // if (Array.isArray(response) && response.length > 0) {
            //     setIsEdit(true);
            // } else {
            //     setIsEdit(false);
            // }

            let categoryId = 0;
            if (response.categoryName) {
                const matchingCategory = surveyCategory.find(cat => cat.codeKrName === response.categoryName);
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
                category: categoryId
            });

        } catch (error) {
            console.error('Error delete board details:', error);
        }
    };

    const getSurveyDetailInfo = async (surveyId: number) => {
        try {
            setSurveyDetail([]);
            setSurveyId(surveyId);
            const response = await getSurveyDetail({ surveyId });
            if (response) {
                setIsEdit(true);
                const formattedResponse = response.map(item => ({
                    ...item,
                    surveyOptionList: item.surveyOptionList || [],  // optionDetails를 surveyOptionList로 변환
                    questionId: item.questionId,
                    num: item.num,
                    type: item.type,
                    content: item.content,
                    satisfactionLv: item.satisfactionLv
                }));
                setSurveyDetail(formattedResponse);
            } else {
                setIsEdit(false);
                setSurveyDetail([])
            }
        } catch (error) {
            console.error('Error fetching survey details:', error);
        }
    };


    const handleCreateSurvey = async () => {
        setShowDialog(false);


        const request = {
            category: category,
            activeFlag: formData.activeFlag,
            surveyName: formData.title || null,
            guideText: formData.guideText || null,
        }

        try {
            const response = await postCreateSurvey(request);
        } catch (error) {
            console.error('Error creating survey:', error);
        }

        fetchSurveyData(page, categoryType, activeFlagType, searchType);
        setFormData(defaultFormData);
    };


    const handleUpdateSurvey = async () => {
        setShowDialog(false);

        const request = {
            surveyId: surveyId,
            category: category,
            activeFlag: formData.activeFlag,
            surveyName: formData.title,
            guideText: formData.guideText,
        }
        
        try {
            const response = await postUpdateSurvey(request);
        } catch (error) {
            console.error('Error delete survey details:', error);
        }
        fetchSurveyData(page, categoryType, activeFlagType, searchType);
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
        fetchSurveyData(page, categoryType, activeFlagType, searchType);
        setFormData(defaultFormData);
    };
    
    
    const handleCancelSurvey = async () => {
        setShowDialog(false);
        setFormData(defaultFormData);
        setIsEdit(false);
        fetchSurveyData(page, categoryType, activeFlagType, searchType);
    };

    const handleTitleClick = async (surveyId: number) => {
        getSurveyInfo(surveyId);
    };

    const handleViewClick = async (row: SurveysItem) => {
        getSurveyDetailInfo(row.surveyId);
        // setFormData({
        //     ...formData,
        //     title: row.surveyName,
        //     surveyId: row.surveyId,
        //     activeFlag: row.activeFlag,
        // });
        setViewer(true);
    };
    const handleCreateDetailSurvey = async () => {

        const transformedSurveyDetails = surveyDetail.map(detail => ({
            questionId: detail.questionId,
            num: detail.num,
            type: detail.type,
            content: detail.content,
            optionDetails: detail.surveyOptionList ? detail.surveyOptionList.map(option => ({
                optionId: option.optionId,
                num: option.num,
                content: option.content,
            })) : null,
            // isMultipleChoice: detail.isMultipleChoice,
            // isRequired: detail.isRequired,
            // isOtherEnabled: detail.isOtherEnabled,
            satisfactionLv: detail.satisfactionLv,
        }));

        try {
            const response = await postCreateSurveyDetail({
                surveyId: surveyId,
                surveyDetails: transformedSurveyDetails
            });

            setViewer(false);
            setIsEdit(false);
            setSurveyDetail([]);

            return response;
        } catch (error) {
            console.error('Error creating survey details:', error);
        }
    };

    const handleUpdateDetailSurvey = async () => {
        try {
            const surveyUpdateDetails = surveyDetail.map(detail => ({
                questionId: detail.questionId,
                num: detail.num,
                type: detail.type,
                content: detail.content,
                optionUpdateDetails: detail.surveyOptionList ? detail.surveyOptionList.map(option => ({
                    optionId: option.optionId,
                    num: option.num,
                    content: option.content,
                })) : null,
            }));

            const response = await postUpdateSurveyDetail({
                surveyId: surveyId,
                surveyUpdateDetails: surveyUpdateDetails,
            });

        } catch (error) {
            console.error('Error delete survey details:', error);
        }

        setViewer(false);
        setIsEdit(false);
        setSurveyDetail([]);
    };

    useEffect(() => {
        fetchSurveyData(page, categoryType, activeFlagType);
    }, [page, categoryType, activeFlagType]);

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        const categoryValue = value === '로드맵/전략맵' ? 1 : 2;
        setCategory(categoryValue);
    };

    const [formDataQuestion, setFormDataQuestion] = useState({
        question3: '',
        question4: '',
        questionType: '객관식',
        satisfactionLevel: 10,
        isRequired: false,
        guideMessage: '본 설문조사 결과는 로드맵/전략맵/표준구조모델 활용도 파악을 위한 기초자료로만 활용할 예정이오니, 번거로우시더라도 응답해 주시면 감사하겠습니다.',
    });

    const handleChangeQuestion = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        setFormDataQuestion((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleCalendarClick = (pickerRef) => {
        pickerRef.current?.flatpickr.open();
    };

    const defaultFormData = {
        surveyId: 0,
        title: '',
        activeFlag: 'N',
        guideText: '',
        category: 0,
        categoryName: '',
    }

    const [formData, setFormData] = useState(defaultFormData);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleUsagePurposeChange = (value) => {
        setUsagePurpose((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
    };

    const handleChangeActiveFlag = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setFormData((prev) => ({
            ...prev,
            activeFlag: value === '사용' ? 'Y' : 'N',
        }));
    };

    // useEffect(() => {
    //     setPage(1);
    // }, [pageSize, search]);

    const handleCheckboxChangeDropdown = (option) => {
        setCheckboxes((prev) => ({
            ...prev,
            [option]: !prev[option],
        }));
    };

    // useEffect(() => {
    //     const filteredData = rowData.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData(filteredData.slice(from, to));
    // }, [page, pageSize, search]);

    const openEditDialog = (row: SurveysItem) => {
        // setSele ctedDate(new Date(row.createdDate));
        setIsEdit(true);
        handleTitleClick(row.surveyId);
        setFormData({
            ...formData,
            title: row.surveyName,
            surveyId: row.surveyId,
            activeFlag: row.activeFlag,
            guideText: row.guideText || null,
        });
        setShowDialog(true);
    };

    const openAddDialog = () => {
        // setSelectedDate(undefined);
        // setFile(null);
        setIsEdit(false);
        setShowDialog(true);
    };


    const handleAnswerChange = (questionNum: number, answerIndex: number, value: string) => {
        setSurveyDetail(
            surveyDetail.map((q) => {
                if (q.num === questionNum && q.surveyOptionList) {
                    const newSurveyOptionList = [...q.surveyOptionList];
                    newSurveyOptionList[answerIndex].content = value;
                    return { ...q, surveyOptionList: newSurveyOptionList };
                }
                return q;
            })
        );
    };

    const addAnswer = (questionNum: number) => {
        setSurveyDetail(prevSurveyDetail => {
            return prevSurveyDetail.map(q => {
                // 선택된 질문에만 답변 추가
                if (q.num === questionNum) {
                    const currentOptions = q.surveyOptionList || [];
                    const newOption = {
                        optionId: null,
                        num: (currentOptions.length || 0) + 1,
                        content: ''
                    };

                    return {
                        ...q,
                        surveyOptionList: [...currentOptions, newOption]
                    };
                }
                return q;
            });
        });
        
        // 리렌더링 트리거
        setRefreshKey(prev => prev + 1);
    };
    
    const deleteAnswer = (questionNum: number, answerIndex: number) => {
        setSurveyDetail(prevSurveyDetail => {
            const updatedSurveyDetail = prevSurveyDetail.map(q => {
                if (q.num === questionNum && q.surveyOptionList) {
                    const filteredOptions = q.surveyOptionList.filter((_, idx) => idx !== answerIndex);
                    const reorderedOptions = filteredOptions.map((option, idx) => ({
                        ...option,
                        num: idx + 1,
                        content: option.content
                    }));

                    return {
                        ...q,
                        surveyOptionList: reorderedOptions,
                        optionCount: reorderedOptions.length
                    };
                }
                return q;
            });

            // 상태 업데이트 후 리렌더링 트리거
            setRefreshKey(prev => prev + 1);
            return updatedSurveyDetail;
        });
    };
                        
    const addQuestion = () => {
        const currentDetails = Array.isArray(surveyDetail) ? surveyDetail : [];
        const num = (currentDetails.length || 0) + 1;
        
        // 객관식 질문 타입의 codeId 찾기
        const defaultTypeId = surveyQuestionOptions.find(opt => opt.codeKrName === "객관식")?.codeId || null;
    
        setSurveyDetail([
            ...currentDetails,
            {
                questionId: null,
                num: num,
                type: defaultTypeId, // 기본값을 객관식으로 설정
                content: '',
                surveyOptionList: [],
                isMultipleChoice: false,
                isRequired: false,
                isOtherEnabled: false,
                satisfactionLv: null
            }
        ]);
    };

    const handleQuestionChange = (questionNum: number, field: string, value: any) => {
        setSurveyDetail(
            surveyDetail.map((question) => {
                if (question.num === questionNum) {
                    const updatedQuestion = { ...question, [field]: value };
                    
                    // 질문 유형이 변경될 때 관련 필드 초기화
                    if (field === 'type') {
                        // 객관식인 경우
                        if (surveyQuestionOptions.find(opt => opt.codeId === value)?.codeKrName === "객관식") {
                            updatedQuestion.surveyOptionList = [];
                            updatedQuestion.isMultipleChoice = false;
                            updatedQuestion.isOtherEnabled = false;
                            updatedQuestion.satisfactionLv = null;
                        }
                        // 주관식인 경우
                        else if (surveyQuestionOptions.find(opt => opt.codeId === value)?.codeKrName === "주관식") {
                            updatedQuestion.surveyOptionList = null;
                            updatedQuestion.isMultipleChoice = null;
                            updatedQuestion.isOtherEnabled = null;
                            updatedQuestion.satisfactionLv = null;
                        }
                        // 만족도인 경우
                        else if (surveyQuestionOptions.find(opt => opt.codeId === value)?.codeKrName === "만족도") {
                            updatedQuestion.surveyOptionList = null;
                            updatedQuestion.isMultipleChoice = null;
                            updatedQuestion.isOtherEnabled = null;
                            updatedQuestion.satisfactionLv = 5;
                        }
                    }
                    
                    return updatedQuestion;
                }
                return question;
            })
        );
    };


    const deleteQuestion = (questionNum: number) => {
        setSurveyDetail(
            surveyDetail
                .filter((q) => q.num !== questionNum) // 해당 질문 번호 제외
                .map((q, index) => ({
                    ...q,
                    num: index + 1 // num 값을 1부터 순차적으로 재부여
                }))
        );
    };
        
    const handleCancelDownload = () => {
        setDownload(false);
        setSelectedStartDate(undefined);
        setSelectedEndDate(undefined);
    }



    const [guideTextForPreview, setGuideTextForPreview] = useState('');
    const handleGuideText = async () => {

        try {
            const response = await getSurvey({
                surveyId: surveyId,
            });

            setGuideTextForPreview(response.guideText);

        } catch (error) {
            console.error('Error get survey:', error);
        }
    };




    
    useEffect(() => {
        console.log(surveyDetail);
        // console.log(isEdit);
    }, [surveyDetail]);

    // surveyDetail이나 refreshKey가 변경될 때마다 리렌더링
    useEffect(() => {
        // 강제 리렌더링을 위한 빈 useEffect
    }, [surveyDetail, refreshKey]);

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            value={categoryType}
                            onChange={(e) => {
                                setCategoryType(e.target.value);
                                fetchSurveyData(page, e.target.value, activeFlagType, searchType);
                            }}
                        >
                            <option value=''>구분</option>
                            {surveyCategory.map((col, i) => (
                                <option key={i} value={col.codeId}>
                                    {col.codeKrName}
                                </option>
                            ))}
                        </select>

                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            value={activeFlagType}
                            onChange={(e) => {
                                setActiveFlagType(e.target.value)
                                fetchSurveyData(page, categoryType, e.target.value, searchType);
                            }}
                        >
                            {activeflags.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <div className="w-full">
                            <div className="flex">
                                <input 
                                    type="text" 
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                    placeholder="검색어 입력" 
                                    value={searchType} 
                                    onChange={(e) => {
                                        setSearchType(e.target.value)}
                                    }
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setPage(1);
                                            fetchSurveyData(page, categoryType, activeFlagType, searchType);
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => { setPage(1); fetchSurveyData(page, categoryType, activeFlagType, searchType); }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="datatables">
                    <DataTable<SurveysItem>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        columns={[
                            { accessor: 'rowNum', title: '번호', width: 100, textAlign: 'center' },
                            { 
                                accessor: 'categoryName', 
                                title: '구분', 
                                width: 150, 
                                textAlign: 'center'
                            },
                            { accessor: 'activeFlag', title: '활성 여부', width: 150, textAlign: 'center' },
                            {
                                accessor: 'surveyName',
                                title: '설문명',
                                render: (row: SurveysItem) => (
                                    <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => openEditDialog(row)}>
                                        {row.surveyName}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            // {
                            //     accessor: 'createdDate',
                            //     title: '생성일',
                            //     textAlign: 'center',
                            //     render: ({ createdDate }: any) => {
                            //         const date = new Date(createdDate);
                            //         return date
                            //             .toLocaleDateString('ko-KR', {
                            //                 year: 'numeric',
                            //                 month: '2-digit',
                            //                 day: '2-digit',
                            //             })
                            //             .split('.')
                            //             .slice(0, 3)
                            //             .join('-')
                            //             .trim();
                            //     },
                            // },
                            {
                                accessor: 'view',
                                title: '설문문항 입력/수정',
                                width: 200,
                                render: (row: SurveysItem) => (
                                    <button type="button" className="btn btn-success mx-auto" onClick={() => handleViewClick(row)}>
                                        보기
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'download',
                                title: '통계 데이터',
                                width: 150,
                                render: () => (
                                    <button type="button" className="btn btn-primary mx-auto" onClick={() => setDownload(true)}>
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
                    />
                    <div className="absolute bottom-8 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialog}>
                            <span>등록</span>
                        </button>
                    </div>
                </div>

                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => { handleCancelSurvey() }} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => { handleCancelSurvey() }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {isEdit ? '설문조사 상세' : '설문조사 등록'}
                                        </div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32 text-center">
                                                        구분
                                                    </label>
                                                    <select 
                                                        className="form-select" 
                                                        value={surveyCategory.find(cat => cat.codeKrName === formData.categoryName)?.codeId || ''} 
                                                        onChange={(e) => {
                                                            const selectedCategory = surveyCategory.find(cat => cat.codeId === Number(e.target.value));
                                                            setCategory(Number(e.target.value));
                                                            setFormData(prev => ({
                                                                ...prev,
                                                                categoryName: selectedCategory?.codeKrName || '',
                                                                category: selectedCategory?.codeId || null
                                                            }));
                                                        }}
                                                    >
                                                        <option value='' hidden={true}>구분</option>
                                                            {surveyCategory.map((col, i) => (
                                                                <option key={i} value={col.codeId}>
                                                                    {col.codeKrName}
                                                                </option>
                                                            ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32 text-center" htmlFor="title">
                                                        설문명
                                                    </label>
                                                    <input id="title" type="text" className="form-input" placeholder="텍스트 입력폼" value={formData.title} onChange={handleInputChange} />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32 text-center" htmlFor="guideText">
                                                        안내문구
                                                    </label>
                                                    <input id="guideText" type="text" className="form-input" placeholder="텍스트 입력폼" value={formData.guideText || ''} onChange={handleInputChange} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32 text-center">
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
                    <Dialog as="div" open={viewer} onClose={() => setViewer(false)} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setViewer(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="py-4 text-center text-2xl font-bold ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">2024년도 로드맵/전략맵 설문조사</div>
                                        <div className="flex flex-col h-[calc(100vh-200px)]">
                                            <div className="flex-1 overflow-y-auto p-5">
                                                {Array.isArray(surveyDetail) && surveyDetail
                                                    .sort((a, b) => a.num - b.num)
                                                    .map((question) => (
                                                        <form
                                                            key={`${question.num}-${refreshKey}`}
                                                            className="overflow-x-auto text-nowrap border border-gray-300 rounded-md p-4 mb-6 shadow-sm"
                                                        >
                                                            <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                <label className="overflow-x-auto w-24 shrink-0 sm:w-32">질문 {question.num}</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input"
                                                                    value={question.content}
                                                                    onChange={(e) => handleQuestionChange(question.num, 'content', e.target.value)}
                                                                    placeholder={(surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName || '') + " 질문을 입력하세요"}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    className="text-red-500 hover:underline"
                                                                    onClick={() => deleteQuestion(question.num)}
                                                                >
                                                                    X
                                                                </button>
                                                            </div>

                                                            <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                <label className="w-24 shrink-0 sm:w-32">질문 유형</label>
                                                                <div className="flex items-center gap-4 w-full">
                                                                    <label className="flex items-center gap-2">
                                                                        <input
                                                                            type="radio"
                                                                            className="form-radio"
                                                                            name={`questionType-${question.num}`}
                                                                            // checked={question.type === 1}
                                                                            checked={surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "객관식"}
                                                                            // onChange={() => handleQuestionChange(question.num, 'type', 1)}
                                                                            onChange={() => handleQuestionChange(question.num, 'type', surveyQuestionOptions.find(option => option.codeKrName == "객관식")?.codeId)}
                                                                        />
                                                                        <span>객관식</span>
                                                                    </label>
                                                                    <label className="flex items-center gap-2">
                                                                        <input
                                                                            type="radio"
                                                                            className="form-radio"
                                                                            name={`questionType-${question.num}`}
                                                                            // checked={question.type === 2}
                                                                            checked={surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "주관식"}
                                                                            // onChange={() => handleQuestionChange(question.num, 'type', 2)}
                                                                            onChange={() => handleQuestionChange(question.num, 'type', surveyQuestionOptions.find(option => option.codeKrName == "주관식")?.codeId)}
                                                                        />
                                                                        <span>주관식</span>
                                                                    </label>
                                                                    <label className="flex items-center gap-2">
                                                                        <input
                                                                            type="radio"
                                                                            className="form-radio"
                                                                            name={`questionType-${question.num}`}
                                                                            // checked={question.type === 3}
                                                                            checked={surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "만족도"}
                                                                            // onChange={() => handleQuestionChange(question.num, 'type', 3)}
                                                                            onChange={() => handleQuestionChange(question.num, 'type', surveyQuestionOptions.find(option => option.codeKrName == "만족도")?.codeId)}
                                                                        />
                                                                        <span>만족도</span>
                                                                        {/* {question.type === 3 && ( */}
                                                                        {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "만족도" && (
                                                                            <div className="flex items-center gap-2 ml-2">
                                                                                <span className="text-gray-600 text-sm">만족도 수준:</span>
                                                                                <select
                                                                                    className="form-select ml-2 w-20"
                                                                                    value={question.satisfactionLv}
                                                                                    onChange={(e) => handleQuestionChange(question.num, 'satisfactionLv', e.target.value)}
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
                                                                            {question.surveyOptionList && question.surveyOptionList.map((option, index) => (
                                                                                <div key={`${option.optionId}-${refreshKey}`} className="flex items-center gap-2">
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-input"
                                                                                        value={option.content}
                                                                                        onChange={(e) => handleAnswerChange(question.num, index, e.target.value)}
                                                                                        placeholder={`선택지 ${index + 1}`}
                                                                                    />
                                                                                    <button
                                                                                        type="button"
                                                                                        className="text-red-500 hover:underline"
                                                                                        onClick={() => deleteAnswer(question.num, index)}
                                                                                    >
                                                                                        X
                                                                                    </button>
                                                                                </div>
                                                                            ))}
                                                                            <button
                                                                                type="button"
                                                                                className="flex h-8 w-24 items-center justify-center rounded-md bg-primary text-l text-white"
                                                                                onClick={() => addAnswer(question.num)}
                                                                            >
                                                                                + 답변 추가
                                                                            </button>
                                                                            <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                                                <label className="flex items-start gap-2">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox"
                                                                                        checked={question.isOtherEnabled || false}
                                                                                        onChange={(e) => handleQuestionChange(question.num, 'isOtherEnabled', e.target.checked)}
                                                                                    />
                                                                                    <span>기타 답변 (텍스트 자유 입력) 추가</span>
                                                                                </label>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="mb-4 flex items-center justify-start gap-5 sm:flex md:gap-10">
                                                                        <label className="w-24 shrink-0 sm:w-32">기타 옵션</label>
                                                                        <div className="flex items-center gap-5">
                                                                            <label className="flex items-start gap-2">
                                                                                <input
                                                                                    type="checkbox"
                                                                                    className="form-checkbox"
                                                                                    checked={question.isMultipleChoice || false}
                                                                                    onChange={(e) => handleQuestionChange(question.num, 'isMultipleChoice', e.target.checked)}
                                                                                />
                                                                                <span>복수 선택 허용</span>
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </>
                                                            )}

                                                            {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "주관식" && (
                                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32">기타 옵션</label>
                                                                    <label className="flex items-start gap-2">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-checkbox"
                                                                            checked={question.isRequired || false}
                                                                            onChange={(e) => handleQuestionChange(question.num, 'isRequired', e.target.checked)}
                                                                        />
                                                                        <span>필수 응답</span>
                                                                    </label>
                                                                </div>
                                                            )}
                                                        </form>
                                                    ))}
                                            </div>
    
                                            <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
                                                <div className="flex flex-col items-center justify-center sm:flex-row">
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={addQuestion}>
                                                        질문 추가
                                                    </button>
                                                    {isEdit && (
                                                        <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleUpdateDetailSurvey}>
                                                            수정
                                                        </button>
                                                    )}
                                                    {!isEdit && (
                                                        <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleCreateDetailSurvey}>
                                                            등록
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => { handleGuideText(); setSurveyPreviewModal(true);}}>
                                                        미리보기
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setSurveyPreviewModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="py-4 text-center text-2xl font-bold ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">미리보기</div>
                                        <div className="flex flex-col h-[calc(100vh-200px)]">
                                            <div className="flex-1 overflow-y-auto p-5">
                                                {Array.isArray(surveyDetail) && surveyDetail
                                                    .sort((a, b) => a.num - b.num)
                                                    .map((question) => (
                                                        <form
                                                            key={`${question.num}-${refreshKey}`}
                                                            className="overflow-x-auto text-nowrap border border-gray-300 rounded-md p-4 mb-6 shadow-sm"
                                                        >
                                                            <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                <label className="flex w-full">{question.num}. {question.content}</label>
                                                            </div>

                                                            {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "객관식" && (
                                                                <div className="mb-6 flex items-center justify-between gap-5 sm:flex md:gap-10">
                                                                    <div className="flex flex-col gap-2 w-full">
                                                                        {question.surveyOptionList && question.surveyOptionList.map((option) => (
                                                                            <label key={`${option.optionId}-${refreshKey}`} className="flex items-center gap-2">
                                                                                <input
                                                                                    type="radio"
                                                                                    className="form-radio"
                                                                                    name={`questionType-${question.num}`}
                                                                                    disabled
                                                                                />
                                                                                <span>{option.num}. {option.content}</span>
                                                                            </label>                                                                    
                                                                        ))}
                                                                        {question.isOtherEnabled && (
                                                                            <label className="flex items-center gap-2">
                                                                                <input
                                                                                    type="radio"
                                                                                    className="form-radio"
                                                                                    name={`questionType-${question.num}`}
                                                                                    disabled
                                                                                />
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-input"
                                                                                    placeholder="기타 (직접 입력)"
                                                                                    disabled
                                                                                />
                                                                            </label>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "주관식" && (
                                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                                    <textarea
                                                                        className="form-input w-full"
                                                                        placeholder=""
                                                                        value={''}
                                                                        readOnly
                                                                    />
                                                                </div>
                                                            )}

                                                            {surveyQuestionOptions.find(option => option.codeId === question.type)?.codeKrName == "만족도" && (
                                                                <div className="mb-4">
                                                                    <div className="flex items-center justify-between w-full">
                                                                        <span className="text-sm text-gray-500">매우 불만족</span>

                                                                        <div className="flex justify-between flex-1 mx-4">
                                                                            {Array.from({ length: question.satisfactionLv || 10 }, (_, i) => (
                                                                                <div
                                                                                    key={i}
                                                                                    className="flex flex-col items-center"
                                                                                    style={{ flex: `0 0 ${100 / (question.satisfactionLv || 10)}%` }}
                                                                                >
                                                                                    <span className="text-sm">{i + 1}</span>
                                                                                    <input
                                                                                        type="radio"
                                                                                        className="form-radio mt-1"
                                                                                        name={`rating-${question.num}`}
                                                                                        value={i + 1}
                                                                                        disabled
                                                                                    />
                                                                                </div>
                                                                            ))}
                                                                        </div>

                                                                        <span className="text-sm text-gray-500">매우 만족</span>
                                                                    </div>
                                                                </div>
                                                            )}


                                                        </form>
                                                    ))}
                                                    
                                                <div className="mt-4 text-black flex justify-center">
                                                    <span>{guideTextForPreview}</span>
                                                </div>
                                            </div>

                                            <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
                                                <div className="flex flex-col items-center justify-center sm:flex-row">
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setSurveyPreviewModal(false)}>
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
