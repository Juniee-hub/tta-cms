'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton } from '@/components/common/datatable/button';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { UpdateCaseRequestDTO } from '@/types/advisorySystem/parameters';
import { CaseManagement, GetCaseResponse } from '@/types/advisorySystem/types';
import { createCaseRequestDTO, createCaseRequestSchema, updateCaseRequestDTO, updateCaseRequestSchema } from '@/types/apps/ict-advisory-system/advisory-case-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pagination } from '@mantine/core';
import { Fragment, useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { addBaseUrlToSrc } from '@/components/common/htmlContent/utils';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFormData: GetCaseResponse & UpdateCaseRequestDTO = {
    caseId: 0,
    compName: '',
    title: '',
    cnsutYear: 0,
    content: '',
    fileName: '',
    filePath: '',
    createdDate: new Date().toISOString(),
    updatedDate: '',
    cates: [],
    caseCateReqDTOList: [],
};

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'compName', title: '업체명' },
    { accessor: 'content', title: '내용' },
    { accessor: 'cnsutYear', title: '자문 진행 연도' },
];

const cnsutYearOptions: { label: string; value: number }[] = [];
const currentYear = new Date().getFullYear();
for (let year = currentYear; year >= 2010; year--) {
    cnsutYearOptions.push({ label: year.toString(), value: year });
}

const defaultFilters = {
    title: '',
    compName: '',
    content: '',
    cnsutYear: '',
};

let fixedFilters = defaultFilters;

const AdvisoryCaseManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(8);
    const [totalPages, setTotalPages] = useState(0);

    const [selectedCard, setSelectedCard] = useState<number>(0);
    const [modal, setModal] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [caseManagementData, setCaseManagementData] = useState<CaseManagement[]>([]);
    const [imageUrls, setImageUrls] = useState<{ [key: string]: string }>({});

    const { postGetCaseManagement, postUpdateCaseOrder, getImage, postGetCase, postCreateCase, postUpdateCase, postDeleteCase } = useApiAdvisorySystem();

    const [resetfilters, setResetfilters] = useState(false);
    const [formData, setFormData] = useState(defaultFormData);

    const [isEdit, setIsEdit] = useState(false);

    const [file, setFile] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState<boolean>(false);

    // 미리보기 상태 추가
    const [previewModal, setPreviewModal] = useState(false);

    // 파일 미리보기를 위한 URL 상태 추가
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const [filters, setFilters] = useState(defaultFilters);
    // const [errors, setErrors] = useState<Record<string, string>>({});
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isDisplayModalOpen, setIsDisplayModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [displayOrderData, setDisplayOrderData] = useState<{caseId: number, displayOrder: number}>();

    const {
        // register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<createCaseRequestDTO | updateCaseRequestDTO>({
        resolver: zodResolver(isEdit ? (updateCaseRequestSchema as any) : (createCaseRequestSchema as any)),
        defaultValues: defaultFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (isEdit) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    }, (errors) => {
        console.log(errors);
    });

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleRemoveFile = () => {
        setFile([]);
        setFormData((prev) => ({
            ...prev,
            fileName: '',
        }));
        setValue('file', null as unknown as File | string);
    };

    const fetchCaseManagement = async (page: number) => {
        const request = {
            title: fixedFilters.title,
            compName: fixedFilters.compName,
            content: fixedFilters.content,
            cnsutYear: fixedFilters.cnsutYear,
        };

        const response = await postGetCaseManagement(request, page - 1, pageSize);
        setCaseManagementData(response.content || []);
        setTotalPages(Math.max(1, response.totalPages));
    };

    const updateDisplayOrder = async (caseId: number, newOrder: number) => {
        const request = {
            caseId: caseId,
            displayOrder: newOrder,
        };
        const response = await postUpdateCaseOrder(request);

        fetchCaseManagement(page);
    };

    useEffect(() => {
        fetchCaseManagement(page);
    }, [page]);

    // 이미지 URL을 가져오는 함수
    const loadImage = async (filePath: string) => {
        try {
            const imageBlob = await getImage(filePath);
            const imageUrl = URL.createObjectURL(imageBlob);
            setImageUrls((prev) => ({
                ...prev,
                [filePath]: imageUrl,
            }));
        } catch (error) {
            console.error('이미지 로딩 실패:', error);
        }
    };

    // 컴포넌트가 언마운트될 때 URL 정리
    useEffect(() => {
        return () => {
            Object.values(imageUrls).forEach((url) => URL.revokeObjectURL(url));
        };
    }, []);

    // 케이스 데이터가 변경될 때마다 이미지 로드
    useEffect(() => {
        caseManagementData.forEach((caseItem) => {
            if (caseItem.filePath && !imageUrls[caseItem.filePath]) {
                loadImage(caseItem.filePath);
            }
        });
    }, [caseManagementData]);

    const getCase = async (caseId: number) => {
        const request = {
            caseId: caseId,
        };
        const response = await postGetCase(request);

        // setIsDialogOpen(true);
        setModal(true);

        // setCaseData(response);
        setFormData(response as GetCaseResponse & UpdateCaseRequestDTO);

        reset(response);
        setFile([{
            fileName: response.fileName,
            filePath: response.filePath,
        }]);
        setValue('file', response.fileName);
        setValue('caseCateReqDTOList', response.cates.map((cate) => cate.cate));
    };

    const createCase = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            compName: formData.compName,
            createdDate: formData.createdDate,
            cnsutYear: formData.cnsutYear,
            title: formData.title,
            content: formData.content,
            caseCateReqDTOList: formData.cates.map((cate) => cate.cate),
        };

        try {
            await postCreateCase(file, request);
            fetchCaseManagement(page);
        } catch (error) {
            console.error('케이스 등록 실패:', error);
        }

        resetData();
        setIsLoading(false);
    };

    const updateCase = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            caseId: formData.caseId,
            compName: formData.compName,
            title: formData.title,
            content: formData.content,
            cnsutYear: formData.cnsutYear,
            createdDate: formData.updatedDate ? new Date(formData.updatedDate).toISOString() : '',
            caseCateReqDTOList: formData.cates.map((cate) => cate.cate),
        };

        try {
            await postUpdateCase(file, request);
            fetchCaseManagement(page);
        } catch (error) {
            console.error('케이스 수정 실패:', error);
        }

        resetData();
        setIsLoading(false);
    };

    const deleteCase = async () => {

        setIsDeleteModalOpen(false);
        setIsLoading(true);

        setIsDialogOpen(false);

        try {
            const request = {
                caseId: selectedCard,
            };
            await postDeleteCase(request);
            fetchCaseManagement(page);
        } catch (error) {
            console.error('케이스 삭제 실패:', error);
        }

        resetData();
        setIsLoading(false);
    };

    const handleCardClick = (cardNum: number) => {
        setIsEdit(true);
        setSelectedCard(cardNum);
        getCase(cardNum);
    };

    const handleEditClick = () => {
        setIsDialogOpen(false);
        setIsEdit(true);
        setModal(true);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
        handleResetData();
    };

    const handleCloseModal = () => {
        setModal(false);
        setTimeout(() => {
            handleResetData();
            resetData();
        }, 100);
    };

    const handleRegisterClick = () => {
        setFormData(defaultFormData);
        setIsEdit(false);
        setModal(true);
        setSelectedCard(0);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile([...file, selectedFile]);
            setValue('file', selectedFile, { shouldValidate: true });
        }
    };

    const handleResetData = () => {
        setFormData(defaultFormData);
        setFile([]);
        setSelectedCard(0);
    };

    const nextPage = () => {
        if (page < totalPages) {
            setPage(page + 1);
        }
    };

    const prevPage = () => {
        if (page > 1) {
            setPage(page - 1);
        }
    };

    const goToFirstPage = () => setPage(1);
    const goToLastPage = () => setPage(totalPages);
    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setPage(page);
        }
    };

    const resetFilters = () => {
        setPage(1);
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchCaseManagement(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    const resetData = () => {
        setSelectedCard(0);
        setIsDialogOpen(false);
        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setModal(false);
        setTimeout(() => {
            setIsEdit(false);
            setFormData(defaultFormData);
            reset();
            setFile([]);
        }, 200);
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
            compName: filters.compName,
            content: filters.content,
            cnsutYear: filters.cnsutYear,
        };

        if (page === 1) {
            fetchCaseManagement(page);
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 컨텐츠 캐시를 위한 맵 추가
    const contentCache = useMemo(() => new Map<string, React.ReactNode>(), []);

    // renderContent 함수 최적화
    const renderContent = useCallback((content: string) => {
        if (!content) return null;
        
        // 캐시된 결과가 있으면 반환
        const cacheKey = content;
        if (contentCache.has(cacheKey)) {
            return contentCache.get(cacheKey);
        }
        
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = content;
        const hasImages = tempDiv.querySelector('img') !== null;

        let result: React.ReactNode;
        if (hasImages) {
            const firstImg = tempDiv.querySelector('img');
            const imgSrc = firstImg
                ?.getAttribute('src')
                ?.replace(
                    /^\/api\/v1\/cnsut\/web-editor\/image/,
                    `${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/cnsut/web-editor/image`
                );

            result = (
                <>
                    <div className="mb-2">
                        <img src={imgSrc} alt="IMG" className="max-h-32 object-contain" />
                    </div>
                    <div className="mt-1 cursor-pointer text-sm text-blue-600">...더보기...</div>
                </>
            );
        } else {
            result = (
                <div
                    className="line-clamp-3 max-h-24 overflow-hidden text-gray-700"
                    style={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 3,
                    }}
                >
                    {tempDiv.textContent || ''}
                </div>
            );
        }

        // 결과를 캐시에 저장
        contentCache.set(cacheKey, result);
        return result;
    }, []);

    // 파일이 변경될 때 미리보기 URL 업데이트
    useEffect(() => {
        // 이전 URL 해제
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        // 새 파일이 있으면 URL 생성
        if (file[0] && file[0] instanceof Blob) {
            const newUrl = URL.createObjectURL(file[0]);
            setPreviewUrl(newUrl);
        } else {
            setPreviewUrl(null);
        }

        // 컴포넌트 언마운트 시 URL 해제
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [file]);

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 입력" onKeyPress={handleKeyPress} />
                <TextFilter label="업체명" value={filters.compName} onChange={(value) => setFilters({ ...filters, compName: value })} placeholder="업체명 입력" onKeyPress={handleKeyPress} />
                <TextFilter label="내용" value={filters.content} onChange={(value) => setFilters({ ...filters, content: value })} placeholder="내용 입력" onKeyPress={handleKeyPress} />
                <TextFilter
                    label="자문 진행 연도"
                    value={filters.cnsutYear}
                    onChange={(value) => setFilters({ ...filters, cnsutYear: value })}
                    placeholder="연도 입력 (예: 2024)"
                    onKeyPress={handleKeyPress}
                    type="number"
                />
            </SearchFilter>

            <div className="grid grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                {caseManagementData.map((caseItem) => (
                    <div key={caseItem.caseId} className="rounded-md border border-gray-200 bg-white p-4 shadow-sm">
                        {/* 표출순서 */}
                        <div className="mb-4 flex items-center justify-between border-b pb-2">
                            <span className="ml-3 text-sm font-semibold text-gray-700">표출순서</span>
                            <input
                                type="number"
                                className="w-16 rounded-md border border-gray-300 text-center focus:ring focus:ring-blue-300"
                                value={caseItem.displayOrder}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    const newOrder = parseInt(e.target.value, 10);
                                    if (!isNaN(newOrder)) {
                                        setCaseManagementData((prevData) => prevData.map((item) => (item.caseId === caseItem.caseId ? { ...item, displayOrder: newOrder } : item)));
                                    }
                                }}
                            />
                            <EditButton text="순서 수정" onClick={() => {
                                setDisplayOrderData({caseId: caseItem.caseId, displayOrder: caseItem.displayOrder});
                                setIsDisplayModalOpen(true);
                                }} />
                        </div>

                        {/* 카드 내용 */}
                        <div className="flex h-[calc(100%-60px)] cursor-pointer flex-col" onClick={() => handleCardClick(caseItem.caseId)}>
                            <div className="flex-1 overflow-hidden">
                                <table className="w-full text-sm">
                                    <tbody>
                                        <tr>
                                            <td className="w-20 py-2 align-top font-medium">업체명</td>
                                            <td>
                                                <div className="line-clamp-1 text-gray-700">{caseItem.compName}</div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-20 py-2 align-top font-medium">제목</td>
                                            <td>
                                                <div dangerouslySetInnerHTML={{ __html: caseItem.title }} className="line-clamp-2 font-medium text-gray-700" />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-20 py-2 align-top font-medium">내용</td>
                                            <td>
                                                <div className="text-gray-700">
                                                    {caseItem.content && renderContent(addBaseUrlToSrc(caseItem.content, 'cnsut'))}
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {/* 이미지 */}
                            <div className="mt-4 flex h-32 items-center justify-center rounded-md border border-gray-200 bg-gray-50">
                                {caseItem.filePath ? (
                                    <img src={imageUrls[caseItem.filePath]} alt={caseItem.fileName || '이미지'} className="h-full w-full object-contain" />
                                ) : (
                                    <span className="text-sm text-gray-400">이미지가 없습니다</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 mb-5 flex w-full flex-col items-center justify-center">
                <Pagination
                    total={totalPages}
                    value={page}
                    onChange={setPage}
                    withEdges
                    getItemProps={(pageNum) => ({
                        component: 'button',
                        onClick: () => goToPage(pageNum),
                        style: pageNum === page ? { backgroundColor: '#1c7ed6', color: 'white' } : { border: '1px solid #dee2e6' },
                    })}
                    getControlProps={(control) => {
                        const commonStyles = {
                            border: '1px solid #dee2e6',
                        };

                        if (control === 'first') {
                            return {
                                component: 'button',
                                onClick: goToFirstPage,
                                style: page === 1 ? { ...commonStyles, width: '25px', height: '28px' } : commonStyles,
                            };
                        }
                        if (control === 'last') {
                            return {
                                component: 'button',
                                onClick: goToLastPage,
                                style: page === totalPages ? { ...commonStyles, width: '25px', height: '28px' } : commonStyles,
                            };
                        }
                        if (control === 'next') {
                            return {
                                component: 'button',
                                onClick: nextPage,
                                disabled: page === totalPages,
                                style: page === totalPages ? { ...commonStyles, width: '25px', height: '28px' } : commonStyles,
                            };
                        }
                        if (control === 'previous') {
                            return {
                                component: 'button',
                                onClick: prevPage,
                                disabled: page === 1,
                                style: page === 1 ? { ...commonStyles, width: '25px', height: '28px' } : commonStyles,
                            };
                        }
                        return {};
                    }}
                />
            </div>

            <Transition appear show={isDialogOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={closeDialog}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-black/30" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4">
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
                                    <ModalCloseButton handleCloseModal={closeDialog} />
                                    <ModalTitle title="자문사례관리" />

                                    <FormField.Input
                                        label="기업명"
                                        id="compName"
                                        value={formData?.compName}
                                        disabled={true}
                                        maxLength={100}
                                    />

                                    <FormField.Input
                                        label="제목"
                                        id="title"
                                        value={formData?.title?.replace(/<[^>]*>?/g, ' ') ?? ''}
                                        disabled={true}
                                        maxLength={300}
                                    />

                                    <FormField.Input
                                        label="자문 연도"
                                        id="cnsutYear"
                                        value={formData?.cnsutYear ?? ''}
                                        disabled={true}
                                        count={false}
                                    />

                                    <FormField.WebEditor
                                        label="내용"
                                        id="content"
                                        value={formData?.content}
                                        disabled={true}
                                        readOnly
                                        site="cnsut"
                                        editorConfig={{
                                            id: 'content',
                                            initData: formData?.content.replace(
                                                /src="\/api\/v1\/cnsut\/web-editor\/image/g,
                                                `src="${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/cnsut/web-editor/image`
                                            ),
                                        }}
                                    />

                                    <div className="mt-4 flex flex-col items-center justify-end gap-2 sm:flex-row">
                                        <ListFormButton type="button" text="목록" onClick={closeDialog} />
                                        <DeleteFormButton type="button" onClick={() => setIsDeleteModalOpen(true)} />
                                        <UpdateFormButton type="button" onClick={handleEditClick} />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={resetData}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 py-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={resetData}
                                    />
                                    <ModalTitle title={isEdit ? '자문사례 수정' : '자문사례 등록'} />

                                    <form onSubmit={onSubmit}>
                                        <FormField.Input
                                            label="기업명"
                                            id="compName"
                                            value={formData.compName}
                                            onChange={(e) => {
                                                handleInputChange(e);
                                                setValue('compName', e.target.value);
                                            }}
                                            error={errors.compName?.message}
                                            required
                                            maxLength={100}
                                        />

                                        <FormField.DatePicker
                                            label="등록일"
                                            value={isEdit ? formData.updatedDate : formData.createdDate}
                                            onChange={(date) => {
                                                if (isEdit) {
                                                    setFormData((prev) => ({ ...prev, updatedDate: date }));
                                                } else {
                                                    setFormData((prev) => ({ ...prev, createdDate: date }));
                                                }
                                            }}
                                            // required
                                        />

                                        <FormField.Select
                                            label="사례연도"
                                            name="cnsutYear"
                                            options={cnsutYearOptions}
                                            value={parseInt(formData.cnsutYear) ?? ''}
                                            onChange={(value) => {
                                                if (typeof value === 'number' && value > 0) {
                                                    setFormData((prev) => ({ ...prev, cnsutYear: value }));
                                                    setValue('cnsutYear', value, { shouldValidate: true });
                                                }
                                            }}
                                            error={errors.cnsutYear?.message}
                                            required
                                            placeholder="연도 선택"
                                        />

                                        <FormField.Checkbox
                                            label="구분"
                                            options={[
                                                { 
                                                    label: '표준적용', 
                                                    value: 347, 
                                                    checked: formData.cates.some((cate) => cate.cate === 347) 
                                                },
                                                { 
                                                    label: '표준개발', 
                                                    value: 348, 
                                                    checked: formData.cates.some((cate) => cate.cate === 348) 
                                                },
                                                { 
                                                    label: '동향파악', 
                                                    value: 349, 
                                                    checked: formData.cates.some((cate) => cate.cate === 349) 
                                                }
                                            ]}
                                            onChange={(value, checked, options) => {
                                                const updatedCates = checked 
                                                    ? [...formData.cates, { 
                                                        cate: value, 
                                                        cateNm: options.find(opt => opt.value === value)?.label || ''
                                                    }]
                                                    : formData.cates.filter((cate) => cate.cate !== value);
                                                
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    cates: updatedCates
                                                }));
                                                
                                                setValue('caseCateReqDTOList', updatedCates.map((cate) => cate.cate));
                                            }}
                                            required
                                            error={errors.caseCateReqDTOList?.message}
                                        />

                                        <FormField.Input
                                            label="제목"
                                            id="title"
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => {
                                                handleInputChange(e);
                                                setValue('title', e.target.value);
                                            }}
                                            error={errors.title?.message}
                                            required
                                            maxLength={300}
                                        />

                                        <FormField.FileAttachmentForm
                                            label="파일선택"
                                            files={file}
                                            setFiles={setFile}
                                            activeDeleteFile={activeDeleteFile}
                                            setActiveDeleteFile={setActiveDeleteFile}
                                            handleSetFileDeleteIds={handleRemoveFile}
                                            required={true}
                                            onlyOneFile={true}
                                            setValue={setValue}
                                            // register={register('file')}  // register 함수 직접 호출
                                            error={errors.file?.message}
                                        />

                                        <FormField.WebEditor
                                            label="본문 입력"
                                            name="content"
                                            value={formData.content}
                                            required
                                            site="cnsut"
                                            editorConfig={{
                                                id: 'content',
                                                initData: formData.content,
                                            }}
                                            error={errors.content?.message}
                                        />

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                type="button"
                                                text="취소"
                                                onClick={resetData}
                                            />
                                            <SecondaryFormButton
                                                type="button"
                                                onClick={() => {
                                                    setPreviewModal(true);
                                                }}
                                            />
                                            {isEdit ? 
                                                <UpdateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/> : 
                                                <CreateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>}

                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={previewModal} as={Fragment}>
                <Dialog as="div" className="relative z-[999]" onClose={() => setPreviewModal(false)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-black/30" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center p-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[45rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">

                                    <ModalCloseButton handleCloseModal={() => setPreviewModal(false)} />
                                    <ModalTitle title="미리보기" />
                                    <div className="rounded-md border border-gray-200 p-4 shadow-sm">
                                        <table className="w-full text-left text-sm text-gray-700">
                                            <tbody>
                                                <tr>
                                                    <td className="w-1/5 text-center font-medium">업체명:</td>
                                                    <td>
                                                        <div className="whitespace-pre-wrap break-keep text-gray-700">{formData.compName}</div>
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td className="w-1/5 text-center font-medium">제목:</td>
                                                    <td>
                                                        <div className="whitespace-pre-wrap break-keep text-gray-700">{formData.title}</div>
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td className="w-1/5 text-center font-medium">내용:</td>
                                                    <td>
                                                    <div
                                                        className={`form-textarea min-h-[130px] resize-none`}
                                                        style={{ minHeight: '12rem' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: formData.content.replace(
                                                                /src="\/api\/v1\/cnsut\/web-editor\/image/g,
                                                                `src="${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/cnsut/web-editor/image`
                                                            ) || '',
                                                        }}
                                                    />
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>

                                        <div className="mt-4 flex h-32 items-center justify-center rounded-md border border-gray-200 bg-gray-50">
                                            {previewUrl ? (
                                                <img src={previewUrl} alt="미리보기" className="h-full w-full object-contain" />
                                            ) : formData.filePath ? (
                                                <img src={imageUrls[formData.filePath]} alt={formData.fileName} className="h-full w-full object-contain" />
                                            ) : (
                                                <span className="text-sm text-gray-400">이미지가 없습니다</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-end">
                                        <ListFormButton type="button" text="닫기" onClick={() => setPreviewModal(false)} />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={createCase} type="create" />

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={updateCase} type="update" />

            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={deleteCase} type="delete" />
                
            <CheckModal
                isOpen={isDisplayModalOpen}
                onClose={() => setIsDisplayModalOpen(false)}
                onConfirm={() => {
                    setIsLoading(true);
                    displayOrderData && updateDisplayOrder(displayOrderData?.caseId, displayOrderData?.displayOrder)
                    setIsDisplayModalOpen(false)
                    setIsLoading(false);
                }}
                type="update"
                title="순서 수정"
                message="순서를 수정하시겠습니까?"
            />

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default AdvisoryCaseManagerListTable;
