'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { SurveysItem } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Calendar } from 'lucide-react';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

interface OptionDetail {
    num: number;
    content: string;
}

interface OptionUpdateDetail {
    optionId: number | null;
    num: number;
    content: string;
}

interface SurveyDetail {
    surveyId: number;
    num: number;
    type: number;
    content: string;
    optionDetails: OptionDetail[] | null;
}

// Interface cho update survey detail
interface SurveyUpdateDetail {
    questionId: number;
    num: number;
    type: number;
    content: string;
    optionUpdateDetails: OptionUpdateDetail[] | null;
}

interface SurveyQuestion {
    id: number;
    question: string;
    questionType: '객관식' | '주관식' | '만족도';
    satisfactionLevel: number;
    answers: string[];
    isMultipleChoice: boolean;
    isRequired: boolean;
    isOtherEnabled: boolean;
    textAnswer?: string;
    ratingLevel?: number;
    selectedRating?: number;
}

const SurveyManager = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [recordsData, setRecordsData] = useState(rowData.slice(0, pageSize));
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<SurveysItem[]>([]);
    const [search, setSearch] = useState('');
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
    const { Surveys, getSurvey, postDeleteSurvey, postUpdateSurvey, postCreateSurvey, postCreateSurveyDetail, postUpdateSurveyDetail } = useApiPortals();

    const [questions, setQuestions] = useState<SurveyQuestion[]>([
        {
            id: 1,
            question: '귀하의 소속 조직은 다음 중 어느 유형입니까?',
            questionType: '객관식',
            satisfactionLevel: 10,
            answers: ['공기업/국책(정부출연) 연구기관', '정부부처', '일반 기업체(대기업, 중소기업)', '대학교'],
            isMultipleChoice: false,
            isRequired: false,
            isOtherEnabled: false,
        },
        {
            id: 2,
            question: '로드맵/전략맵/표준구조모델의 활용범위나 활용하실 목적은 무엇입니까?',
            questionType: '객관식',
            satisfactionLevel: 10,
            answers: ['ICT 동향 파악 및 지식 습득', '사업 기획, 전략 및 정책 수립', '기술개발(R&D) 및 표준화 활동 기초자료', '제품 개발 및 사업화'],
            isMultipleChoice: true,
            isRequired: false,
            isOtherEnabled: false,
        },
    ]);

    const fetchSurveyData = async () => {
        try {
            const response = await Surveys({
                category: null,
                activeFlag: null,
                surveyName: null,
            });
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching board data:', error);
        }
    };

    const handleDeleteSurvey = async (surveyId: number) => {
        try {
            const response = await postDeleteSurvey({
                surveyId: surveyId,
            });
            if (response) {
                setShowDialog(false);
                fetchSurveyData();
            }
            return response;
        } catch (error) {
            console.error('Error delete survey details:', error);
        }
    };

    const handleCreateSurvey = async () => {
        try {
            const response = await postCreateSurvey({
                category: category,
                activeFlag: formData.activeFlag,
                surveyName: formData.title,
            });

            if (response) {
                setShowDialog(false);
                fetchSurveyData();
            }

            return response;
        } catch (error) {
            console.error('Error creating survey:', error);
        }
    };

    const handleUpdateSurvey = async () => {
        try {
            const response = await postUpdateSurvey({
                surveyId: formData.surveyId,
                category: category,
                activeFlag: formData.activeFlag,
                surveyName: formData.title,
            });
            if (response) {
                setShowDialog(false);
                fetchSurveyData();
            }
            return response;
        } catch (error) {
            console.error('Error delete survey details:', error);
        }
    };

    const handleTitleClick = async (surveyId: number) => {
        try {
            const response = await getSurvey({
                surveyId: surveyId,
            });
            return response;
        } catch (error) {
            console.error('Error delete board details:', error);
        }
    };

    const handleViewClick = async (row: SurveysItem) => {
        setFormData({
            ...formData,
            title: row.surveyName,
            surveyId: row.surveyId,
            activeFlag: row.activeFlag,
        });
        setViewer(true);
    };

    const handleCreateDetailSurvey = async () => {
        try {
            const response = await postCreateSurveyDetail({
                surveyId: formData.surveyId,
                surveyDetails: [
                    {
                        surveyId: formData.surveyId,
                        num: 1,
                        type: 1,
                        content: '객관식 질문',
                        optionDetails: [
                            { num: 1, content: '옵션 1' },
                            { num: 2, content: '옵션 2' },
                        ],
                    },
                    {
                        surveyId: formData.surveyId,
                        num: 2,
                        type: 2,
                        content: '주관식 질문',
                        optionDetails: null,
                    },
                ],
            });

            if (response) {
                setViewer(false);
            }

            return response;
        } catch (error) {
            console.error('Error creating survey details:', error);
        }
    };

    const handleUpdateDetailSurvey = async () => {
        try {
            const response = await postUpdateSurveyDetail({
                surveyId: formData.surveyId,
                surveyUpdateDetails: [
                    {
                        questionId: 1,
                        num: 1,
                        type: 2,
                        content: '수정된 주관식 내용입니다.',
                        optionUpdateDetails: null,
                    },
                    {
                        questionId: 2,
                        num: 2,
                        type: 2,
                        content: '수정된 두번째 유형이 같은 내용입니다.',
                        optionUpdateDetails: null,
                    },
                    {
                        questionId: 3,
                        num: 3,
                        type: 1,
                        content: '수정된 세번째 유형이 같은 내용입니다.',
                        optionUpdateDetails: [
                            {
                                optionId: 1,
                                num: 1,
                                content: '수정된 객관식 첫번째 질문입니다.11',
                            },
                            {
                                optionId: null,
                                num: 2,
                                content: '새롭게 추가된 두번째 질문입니다.22',
                            },
                            {
                                optionId: null,
                                num: 3,
                                content: '새롭게 추가된 세번째 질문입니다.33',
                            },
                        ],
                    },
                ],
            });
            setReview(true);
            return response;
        } catch (error) {
            console.error('Error delete survey details:', error);
        }
    };

    useEffect(() => {
        fetchSurveyData();
    }, []);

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

    const [formData, setFormData] = useState({
        surveyId: 0,
        title: '',
        activeFlag: 'N',
    });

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

    useEffect(() => {
        setPage(1);
    }, [pageSize, search]);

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
        // setSelectedDate(new Date(row.createdDate));
        setFormData({
            ...formData,
            title: row.surveyName,
            surveyId: row.surveyId,
            activeFlag: row.activeFlag,
        });
        handleTitleClick(row.surveyId);
        setIsEdit(true);
        setShowDialog(true);
    };

    const openAddDialog = () => {
        // setSelectedDate(undefined);
        // setFile(null);
        setIsEdit(false);
        setShowDialog(true);
    };

    const handleQuestionChange = (id: number, field: keyof SurveyQuestion, value: any) => {
        setQuestions(questions.map((q) => (q.id === id ? { ...q, [field]: value } : q)));
    };

    const handleAnswerChange = (questionId: number, answerIndex: number, value: string) => {
        setQuestions(
            questions.map((q) => {
                if (q.id === questionId) {
                    const newAnswers = [...q.answers];
                    newAnswers[answerIndex] = value;
                    return { ...q, answers: newAnswers };
                }
                return q;
            })
        );
    };

    const addAnswer = (questionId: number) => {
        setQuestions(
            questions.map((q) => {
                if (q.id === questionId) {
                    return { ...q, answers: [...q.answers, ''] };
                }
                return q;
            })
        );
    };

    const addQuestion = () => {
        const newId = Math.max(...questions.map((q) => q.id)) + 1;
        setQuestions([
            ...questions,
            {
                id: newId,
                question: '',
                questionType: '객관식',
                satisfactionLevel: 10,
                answers: [''],
                isMultipleChoice: false,
                isRequired: false,
                isOtherEnabled: false,
            },
        ]);
    };

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        {/* Dropdown */}
                        <div className="dropdown w-full sm:w-auto">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                button={
                                    <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                        <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">구분</span>
                                        <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                    </div>
                                }
                            >
                                <ul className="!min-w-[140px]">
                                    {['로드맵/전략맵', '표준구조모델'].map((option, index) => (
                                        <li key={index} className="flex flex-col text-nowrap" onClick={(e) => e.stopPropagation()}>
                                            <div className="flex items-center px-4 py-1">
                                                <label className="mb-0 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={checkboxes[option]}
                                                        onChange={() => handleCheckboxChangeDropdown(option)}
                                                        className="form-checkbox"
                                                        defaultValue={option}
                                                    />
                                                    <span>{option}</span>
                                                </label>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Dropdown>
                        </div>
                        <div className="dropdown w-full sm:w-auto">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                button={
                                    <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                        <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">활성 여부</span>
                                        <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                    </div>
                                }
                            >
                                <ul className="!min-w-[140px]">
                                    {['사용', '미사용'].map((option, index) => (
                                        <li key={index} className="flex flex-col text-nowrap" onClick={(e) => e.stopPropagation()}>
                                            <div className="flex items-center px-4 py-1">
                                                <label className="mb-0 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={checkboxes[option]}
                                                        onChange={() => handleCheckboxChangeDropdown(option)}
                                                        className="form-checkbox"
                                                        defaultValue={option}
                                                    />
                                                    <span>{option}</span>
                                                </label>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Dropdown>
                        </div>

                        <div className="w-full">
                            <div className="flex">
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData as any}
                        columns={[
                            { accessor: 'surveyId', title: '번호', width: 50, textAlign: 'center' },
                            { accessor: 'category', title: '구분', width: 150, textAlign: 'center' },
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
                            {
                                accessor: 'createdDate',
                                title: '생성일',
                                textAlign: 'center',
                                render: ({ createdDate }: any) => {
                                    const date = new Date(createdDate);
                                    return date
                                        .toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        })
                                        .split('.')
                                        .slice(0, 3)
                                        .join('-')
                                        .trim();
                                },
                            },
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
                        onPageChange={(p) => setPage(p)}
                        minHeight={200}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                    />
                    <div className="absolute bottom-8 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialog}>
                            <span>등록</span>
                        </button>
                    </div>
                </div>
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)} className="relative z-50">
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
                                            onClick={() => setShowDialog(false)}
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
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        구분
                                                    </label>
                                                    <select className="form-select" value={category === 1 ? '로드맵/전략맵' : '표준구조모델'} onChange={handleCategoryChange}>
                                                        <option value="로드맵/전략맵">로드맵/전략맵</option>
                                                        <option value="표준구조모델">표준구조모델</option>
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                        설문명
                                                    </label>
                                                    <input id="title" type="text" className="form-input" placeholder="텍스트 입력폼" value={formData.title} onChange={handleInputChange} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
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
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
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
                <Transition appear show={download} as={Fragment}>
                    <Dialog as="div" open={download} onClose={() => setDownload(false)} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 px-10 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setDownload(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="py-4 text-center text-xl font-bold  ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">설문조사 통계 데이터 기간 선택</div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 flex items-center justify-between gap-4 sm:flex md:gap-4">
                                                    <div className="relative flex-1">
                                                        <Flatpickr
                                                            ref={startPickrRef}
                                                            value={selectedStartDate}
                                                            options={{
                                                                dateFormat: 'Y.m',
                                                                position: isRtl ? 'auto right' : 'auto left',
                                                                clickOpens: false,
                                                            }}
                                                            className="form-input"
                                                            onChange={(date) => setSelectedStartDate(date[0])}
                                                            placeholder="2023.10 자동완성"
                                                        />
                                                        <Calendar
                                                            className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500"
                                                            onClick={() => handleCalendarClick(startPickrRef)}
                                                        />
                                                    </div>

                                                    <div className="text-2xl font-bold">~</div>

                                                    <div className="relative flex-1">
                                                        <Flatpickr
                                                            ref={endPickrRef}
                                                            value={selectedEndDate}
                                                            options={{
                                                                dateFormat: 'Y.m',
                                                                position: isRtl ? 'auto right' : 'auto left',
                                                                clickOpens: false,
                                                            }}
                                                            className="form-input"
                                                            onChange={(date) => setSelectedEndDate(date[0])}
                                                            placeholder="2023.10 자동완성"
                                                        />
                                                        <Calendar
                                                            className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500"
                                                            onClick={() => handleCalendarClick(endPickrRef)}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="mt-8 flex flex-col items-center justify-center sm:flex-row">
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setDownload(false)}>
                                                        다운로드
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setDownload(false)}>
                                                        닫기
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
                                        <div className="p-5">
                                            {questions.map((question) => (
                                                <form key={question.id} className="overflow-x-auto text-nowrap border-t-2 border-t-black">
                                                    <div className="mb-4 mt-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32">절문 {question.id}</label>
                                                        <input
                                                            type="text"
                                                            className="form-input"
                                                            value={question.question}
                                                            onChange={(e) => handleQuestionChange(question.id, 'question', e.target.value)}
                                                            placeholder="귀하의 소속 조직은 다음 중 어느 유형입니까?"
                                                        />
                                                    </div>

                                                    <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                        <label className="w-24 shrink-0 sm:w-32">절문 유형</label>
                                                        <div className="flex gap-6">
                                                            {['객관식', '주관식', '만족도'].map((type) => (
                                                                <label key={type} className="inline-flex cursor-pointer items-center gap-2">
                                                                    <input
                                                                        type="radio"
                                                                        className="form-radio"
                                                                        name={`questionType-${question.id}`}
                                                                        checked={question.questionType === type}
                                                                        onChange={() => handleQuestionChange(question.id, 'questionType', type)}
                                                                    />
                                                                    <span>{type}</span>
                                                                </label>
                                                            ))}
                                                        </div>
                                                        <label className="w-24 shrink-0 sm:w-20">만족도 수준</label>
                                                        <select
                                                            className="form-select"
                                                            value={question.satisfactionLevel}
                                                            onChange={(e) => handleQuestionChange(question.id, 'satisfactionLevel', parseInt(e.target.value))}
                                                        >
                                                            {[10, 20, 30].map((value) => (
                                                                <option key={value} value={value}>
                                                                    {value}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32">답변</label>
                                                        <div className="flex w-full flex-col gap-4">
                                                            {question.answers.map((answer, index) => (
                                                                <input
                                                                    key={index}
                                                                    type="text"
                                                                    className="form-input"
                                                                    value={answer}
                                                                    onChange={(e) => handleAnswerChange(question.id, index, e.target.value)}
                                                                />
                                                            ))}
                                                            <button
                                                                type="button"
                                                                className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-xl text-white"
                                                                onClick={() => addAnswer(question.id)}
                                                            >
                                                                +
                                                            </button>
                                                            <label className="flex items-center gap-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox"
                                                                    checked={question.isOtherEnabled}
                                                                    onChange={(e) => handleQuestionChange(question.id, 'isOtherEnabled', e.target.checked)}
                                                                />
                                                                <span>기타 답변 (텍스트 자유 입력) 추가</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32">복수 선택 여부</label>
                                                        <label className="flex items-start gap-2">
                                                            <input
                                                                type="checkbox"
                                                                className="form-checkbox"
                                                                checked={question.isMultipleChoice}
                                                                onChange={(e) => handleQuestionChange(question.id, 'isMultipleChoice', e.target.checked)}
                                                            />
                                                            <span>복수 선택 가능</span>
                                                        </label>
                                                    </div>
                                                </form>
                                            ))}
                                            <form className="mt-6 overflow-x-auto text-nowrap border-t-2 border-t-black">
                                                <div className="mb-4 mt-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="question3">
                                                        절문 3
                                                    </label>
                                                    <input
                                                        id="question3"
                                                        name="question3"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="로드맵/전략맵/표준구조모델 관련 자유의견(개선방안)이 있으시다면 작성부탁드립니다."
                                                        value={formDataQuestion.question3}
                                                        onChange={handleChangeQuestion}
                                                    />
                                                </div>
                                                <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                    <label htmlFor="questionType" className="w-24 shrink-0 sm:w-32">
                                                        절문 유형
                                                    </label>
                                                    <div className="flex gap-6">
                                                        {['객관식', '주관식', '만족도'].map((type) => (
                                                            <label key={type} className="inline-flex cursor-pointer items-center gap-2">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="questionType"
                                                                    value={type}
                                                                    checked={formDataQuestion.questionType === type}
                                                                    onChange={handleChangeQuestion}
                                                                />
                                                                <span>{type}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                    <label htmlFor="satisfactionLevel" className="w-24 shrink-0 sm:w-20">
                                                        만족도 수준
                                                    </label>
                                                    <select
                                                        id="satisfactionLevel"
                                                        name="satisfactionLevel"
                                                        className="form-select"
                                                        value={formDataQuestion.satisfactionLevel}
                                                        onChange={handleChangeQuestion}
                                                    >
                                                        {[10, 20, 30].map((value) => (
                                                            <option key={value} value={value}>
                                                                {value}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="isRequired">
                                                        필수 응답 여부
                                                    </label>
                                                    <label htmlFor="isRequired" className="flex items-start gap-2">
                                                        <input
                                                            type="checkbox"
                                                            id="isRequired"
                                                            name="isRequired"
                                                            className="form-checkbox"
                                                            checked={formDataQuestion.isRequired}
                                                            onChange={handleChangeQuestion}
                                                        />
                                                        <span>필수응답</span>
                                                    </label>
                                                </div>
                                            </form>

                                            {/* Form Question 4 */}
                                            <form className="mt-6 overflow-x-auto text-nowrap border-t-2 border-t-black">
                                                <div className="mb-4 mt-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="question4">
                                                        절문 4
                                                    </label>
                                                    <input
                                                        id="question4"
                                                        name="question4"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="로드맵/전략맵/표준구조모델 서비스의 만족도를 1~10중 선택해 주세요."
                                                        value={formDataQuestion.question4}
                                                        onChange={handleChangeQuestion}
                                                    />
                                                </div>
                                                <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                    <label htmlFor="questionType" className="w-24 shrink-0 sm:w-32">
                                                        절문 유형
                                                    </label>
                                                    <div className="flex gap-6">
                                                        {['객관식', '주관식', '만족도'].map((type) => (
                                                            <label key={type} className="inline-flex cursor-pointer items-center gap-2">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="questionType"
                                                                    value={type}
                                                                    checked={formDataQuestion.questionType === type}
                                                                    onChange={handleChangeQuestion}
                                                                />
                                                                <span>{type}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                    <label htmlFor="satisfactionLevel" className="w-24 shrink-0 sm:w-20">
                                                        만족도 수준
                                                    </label>
                                                    <select
                                                        id="satisfactionLevel"
                                                        name="satisfactionLevel"
                                                        className="form-select"
                                                        value={formDataQuestion.satisfactionLevel}
                                                        onChange={handleChangeQuestion}
                                                    >
                                                        {[10, 20, 30].map((value) => (
                                                            <option key={value} value={value}>
                                                                {value}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </form>

                                            {/* Guide Message */}
                                            <form className="mt-6 overflow-x-auto text-nowrap border-t-2 border-t-black">
                                                <div className="mb-4 mt-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="guideMessage">
                                                        안내 문구
                                                    </label>
                                                    <textarea
                                                        id="guideMessage"
                                                        name="guideMessage"
                                                        rows={4}
                                                        cols={50}
                                                        className="w-full border p-2"
                                                        value={formDataQuestion.guideMessage}
                                                        onChange={handleChangeQuestion}
                                                    />
                                                </div>
                                            </form>

                                            <div className="mt-8 flex flex-col items-center justify-center sm:flex-row">
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={addQuestion}>
                                                    질문추가
                                                </button>
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleCreateDetailSurvey}>
                                                    최종적용
                                                </button>
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={handleUpdateDetailSurvey}>
                                                    미리보기
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                                <Transition appear show={finalapply} as={Fragment}>
                                    <Dialog as="div" open={finalapply} onClose={() => setFinalapply(false)} className="relative z-50">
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
                                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                                        <button
                                                            type="button"
                                                            onClick={() => setFinalapply(false)}
                                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                        >
                                                            <IconX />
                                                        </button>
                                                        <div className="py-4 text-center text-xl font-bold ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">설문을 저장하시겠습니까?</div>
                                                        <div className={`flex flex-col items-center justify-center sm:flex-row`}>
                                                            <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setFinalapply(false)}>
                                                                확인
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setFinalapply(false)}>
                                                                취소
                                                            </button>
                                                        </div>
                                                    </Dialog.Panel>
                                                </Transition.Child>
                                            </div>
                                        </div>
                                    </Dialog>
                                </Transition>
                                <Transition appear show={review} as={Fragment}>
                                    <Dialog as="div" open={review} onClose={() => setReview(false)} className="relative z-50">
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
                                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                                        <button
                                                            type="button"
                                                            onClick={() => setReview(false)}
                                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                        >
                                                            <IconX />
                                                        </button>
                                                        <div className="mx-auto p-4">
                                                            <h2 className="mb-4 text-xl font-bold text-blue-500">설문조사</h2>

                                                            <div className="mb-4 overflow-x-auto text-nowrap border p-2">
                                                                <p className="mb-2">1. 귀하의 소속 조직은 다음 중 어떤 유형입니까?</p>
                                                                {['1. 공기업/국책(정부출연) 연구기관', '2. 정부부처', '3. 일반 기업체(대기업, 중소기업)', '4. 대학교', '5. 기타'].map(
                                                                    (option, index) => (
                                                                        <div key={index} className="mb-2 flex items-center">
                                                                            <label className="flex items-center font-normal">
                                                                                <input
                                                                                    type="radio"
                                                                                    name="organizationType"
                                                                                    value={option}
                                                                                    checked={organizationType === option}
                                                                                    onChange={() => setOrganizationType(option)}
                                                                                    className="mr-2"
                                                                                />
                                                                                {option}
                                                                            </label>
                                                                            {option === '5. 기타' && organizationType === option && (
                                                                                <input
                                                                                    type="text"
                                                                                    value={customOrganization}
                                                                                    onChange={(e) => setCustomOrganization(e.target.value)}
                                                                                    placeholder="기타 입력"
                                                                                    className="ml-2 w-full rounded border p-1 focus:outline-none"
                                                                                />
                                                                            )}
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>

                                                            <div className="mb-4 overflow-x-auto text-nowrap border p-2">
                                                                <p className="mb-2">2. 로드맵/전략맵/표준구조모델의 활용범위나 활용하실 목적은 무엇입니까? (복수 응답가능)</p>
                                                                {[
                                                                    '1. ICT 동향 파악 및 지식 습득',
                                                                    '2. 사업 기획, 전략 및 정책 수립',
                                                                    '3. 기술개발(R&D) 및 표준화 활동 기초자료',
                                                                    '4. 제품 개발 및 사업화',
                                                                    '5. 정부 과제 수주',
                                                                    '6. 논문 등 교육·세미나 자료',
                                                                    '7. 기타',
                                                                ].map((option, index) => (
                                                                    <div key={index} className="mb-2 flex items-center">
                                                                        <label className="flex items-center font-normal">
                                                                            <input
                                                                                type="checkbox"
                                                                                value={option}
                                                                                checked={usagePurpose.includes(option)}
                                                                                onChange={() => handleUsagePurposeChange(option)}
                                                                                className="mr-2"
                                                                            />
                                                                            {option}
                                                                        </label>
                                                                        {option === '7. 기타' && usagePurpose.includes(option) && (
                                                                            <input
                                                                                type="text"
                                                                                value={customPurpose}
                                                                                onChange={(e) => setCustomPurpose(e.target.value)}
                                                                                placeholder="기타 입력"
                                                                                className="ml-2 w-full rounded border p-1 focus:outline-none"
                                                                            />
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                            <div className="mb-4 overflow-x-auto text-nowrap border p-2">
                                                                <p className="mb-2">3. 로드맵/전략맵/표준구조모델 관련 자유의견(개선방안)이 있으시다면 작성부탁드립니다.</p>
                                                                <textarea
                                                                    value={improvementSuggestions}
                                                                    onChange={(e) => setImprovementSuggestions(e.target.value)}
                                                                    className="w-full rounded border p-2"
                                                                    rows={4}
                                                                ></textarea>
                                                            </div>
                                                            <div className="mb-4 overflow-x-auto text-nowrap border p-2">
                                                                <p className="mb-2">4. 로드맵/전략맵/표준구조모델 서비스의 만족도를 1~10중 선택해주세요.</p>
                                                                <div className="flex items-center justify-between">
                                                                    <span>매우불만족</span>
                                                                    <div className="flex items-center gap-10">
                                                                        {[...Array(10)].map((_, i) => (
                                                                            <label key={i} className="flex flex-col items-center">
                                                                                <input
                                                                                    type="radio"
                                                                                    name="satisfaction"
                                                                                    value={i + 1}
                                                                                    checked={satisfaction === i + 1}
                                                                                    onChange={() => setSatisfaction(i + 1)}
                                                                                    className="mb-1"
                                                                                />
                                                                                <span>{i + 1}</span>
                                                                            </label>
                                                                        ))}
                                                                    </div>
                                                                    <span>매우만족</span>
                                                                </div>
                                                            </div>
                                                            <div className="text-center">
                                                                본 저작물은 저작권자/관리자의 허락을 받아 제작되었습니다. 저작권 규정을 준수해 주시기 바라며, 상업적 용도로 사용하지 마시기 바랍니다.
                                                                문의사항이 있으시면 연락 바랍니다.
                                                            </div>
                                                        </div>
                                                    </Dialog.Panel>
                                                </Transition.Child>
                                            </div>
                                        </div>
                                    </Dialog>
                                </Transition>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </>
    );
};

export default SurveyManager;
