'use client';
import { Dialog, Transition } from '@headlessui/react';
import 'tippy.js/dist/tippy.css';
import { Fragment, use, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Select from 'react-select';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMembersResponse, Members, GetAllMainCateResponse } from '@/types/advisorySystem/types';
import { GetMembersRequestDTO, GetAllMainCateRequestDTO, GetMailTemplatesRequestDTO, SendMailsRequest } from '@/types/advisorySystem/parameters';
import { FormField } from '@/components/common/form/FormField';
import { DatePickerFilter } from '@/components/common/search/datepicker-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { selectStyles } from '@/utils/select';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { CreateFormButton, ListFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { ButtonFilter } from '@/components/common/search/button-filter';
import MailTemplateForm from '@/components/apps/ict-advisory-system/sending-mail/template-form';
import { DataTableColumn } from 'mantine-datatable';
import CheckModal from '@/components/common/modal/check-modal';
import LoadingDialog from '@/components/common/form/Loading';

const isCompanyType = [
    { label: '전체', value: '' },
    { label: '기업', value: 'Y' },
    { label: '전문가', value: 'N' },
];

const sortNmType = [
    { label: '가입일시', value: 'createdDate' },
    { label: '아이디', value: 'memberId' },
    { label: '이름', value: 'name' },
];

const sortType = [
    { label: '오름차순', value: 'asc' },
    { label: '내림차순', value: 'desc' },
];

const sendType = [
    { label: '개별발송', value: 'Y' },
    { label: '동보발송', value: 'N' },
];

const defaultFilters = {
    isCompany: '',
    sortNm: sortNmType[0].value,
    sort: sortType[0].value,
    memberId: '',
    name: '',
    email: '',
    mainCateList: [],
};

let fixedFilters = defaultFilters;

const SendingMailTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [membersList, setMembersList] = useState<Members[]>([]);
    const [selectedMembers, setSelectedMembers] = useState<Members | null>(null);
    const [checkedMembers, setCheckedMembers] = useState<Members[]>([]);

    const [allMainCateList, setAllMainCateList] = useState<GetAllMainCateResponse[] | null>(null);

    const [modal, setModal] = useState(false);
    const [mailTemplates, setMailTemplates] = useState<any>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
    const [sendtype, setSendType] = useState<string>('Y');
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());

    const [adminInfo, setAdminInfo] = useState<any>(null);
    const [adminInfos, setAdminInfos] = useState<any>([]);
    const [selectedEmail, setSelectedEmail] = useState('');

    const { postGetMembers, postGetAllMainCate, postGetMailTemplates, getAdminInfo, getAdminInfos, postSendMails } = useApiAdvisorySystem();

    const [mainCateList, setMainCateList] = useState<any[]>([]);
    const [checkedMainCateList, setCheckedMainCateList] = useState<[]>([]);
    const [checkedSubCateList, setCheckedSubCateList] = useState<any[]>([]);

    const [filters, setFilters] = useState(defaultFilters);

    const [templateModal, setTemplateModal] = useState<boolean>(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const columns = [
        {
            accessor: 'activate',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex h-full items-center justify-center">
                    <label className="tta-checkbox flex h-6 w-6 items-center justify-between">
                        <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 cursor-pointer appearance-none rounded-md border border-gray-400 checked:border-transparent checked:bg-blue-500"
                            checked={checkedMembers.some((member) => member.memberId === row.memberId)}
                            onChange={() => {
                                if (checkedMembers.some((member) => member.memberId === row.memberId)) {
                                    setCheckedMembers(checkedMembers.filter((member) => member.memberId !== row.memberId));
                                } else {
                                    setCheckedMembers([...checkedMembers, row]);
                                }
                            }}
                        />
                        <span className="tta-checkbox--checkmark absolute top-0.5"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'memberId',
            title: 'ID',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.memberId}
                </div>
            ),
        },
        {
            accessor: 'name',
            title: '이름',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.name}
                </div>
            ),
        },
        {
            accessor: 'email',
            title: '이메일',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.email}
                </div>
            ),
        },
        {
            accessor: 'createdDate',
            title: '가입일',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="text-center">
                    {/* {`${row.createdDate.split('T')[0]} ${row.createdDate.split('T')[1].split('.')[0]}`} */}
                    {`${row.createdDate.split('T')[0]}`}
                </div>
            ),
        },
    ] as DataTableColumn<Members>[];

    const fetchMembersData = async () => {
        let reqDTO: GetMembersRequestDTO = {
            isCompany: fixedFilters.isCompany,
            memberId: fixedFilters.memberId,
            name: fixedFilters.name,
            email: fixedFilters.email,
            sortNm: fixedFilters.sortNm,
            sort: fixedFilters.sort,
            mainCateInfoList: fixedFilters.mainCateList.map((mainCate) => ({
                mainCateId: mainCate.mainCateCd,
                subCateInfoList: mainCate.subCateInfoList.map((subCate) => ({
                    subCateId: subCate.subCateId,
                })),
            })),
        };

        try {
            const response = await postGetMembers(reqDTO, page - 1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.isCompany = '';
        fixedFilters.sortNm = 'createdDate';
        fixedFilters.sort = 'asc';
        fetchMembersData();
    }, []);

    const fetchAllMainCateData = async () => {
        try {
            const response = await postGetAllMainCate({});

            const refineCateList = response.map((item) => ({
                codeId: item.codeId,
                mainCateCd: item.mainCateCd,
                mainCateNm: item.mainCateNm,
                subCateList: item.subCateList.filter((subCate) => subCate.subCateNm !== "기타").map((subCate) => ({
                    subMainCateCd: subCate.subCateCd,
                    subCateCd: subCate.subCateCd,
                    subCateNm: subCate.subCateNm,
                })),
            }));

            setAllMainCateList(refineCateList);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleMembersSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchMembersData();
        handleInitMainCateList();
        setCheckedMainCateList([]);
        setCheckedSubCateList([]);
    };

    const handleInitMainCateList = () => {
        setMainCateList([]);
    };

    const handleSetMainCateList = () => {
        checkedSubCateList.forEach((item) => {
            if (checkedMainCateList.includes(item.mainCateId)) {
                const existingMainCate = mainCateList.find((mainCate) => mainCate.mainCateId === item.mainCateId);
                if (existingMainCate) {
                    existingMainCate.subCateInfoList.push({ subCateId: item.subCateId });
                } else {
                    setMainCateList((prev) => [...prev, { mainCateId: item.mainCateId, subCateInfoList: [{ subCateId: item.subCateId }] }]);
                }
            }
        });
    };

    const handleCreate = async () => {

        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request: SendMailsRequest = {
            title: selectedTemplate.title,
            content: selectedTemplate.content,
            reserveYn: sendtype,
            reserveDate: selectedDate.toISOString().replace(/\.\d{3}Z$/, "Z") || null, 
            email: selectedEmail,
            mailReceiverList: checkedMembers.map((member) => ({
                email: member.email,
                name: member.name,
            })),
        };

        try {
            await postSendMails(files, request);
        } catch (error) {
            console.log('Error:', error);
        }
        
        setModal(false);
        setIsLoading(false);
    };

    const handleClickSendMail = async () => {
        try {

            const response = await postGetMailTemplates(page - 1, pageSize);
            
            const templates = response.content.map((template) => ({
                title: template.title.toString(),
                mailTemplateId: template.mailTemplateId.toString(),
                content: template.content.toString(),
            }));
            console.log('templates', templates);

            setMailTemplates(templates);


            if (templates && templates.length > 0) {
                setSelectedTemplate(templates[0]);
                console.log('selectedTemplate', templates[0]);
            }

            const adminInfoResponse = await getAdminInfo();
            setAdminInfo(adminInfoResponse);
            //console.log("Admin Info:", adminInfoResponse);
            const adminInfoResponses = await getAdminInfos();
            setAdminInfos(adminInfoResponses);
            //console.log("Admin Infosss:", adminInfoResponses);
            setSelectedEmail(adminInfoResponse.email);
        } catch (error) {
            console.log('Error fetching mail templates', error);
        }
        setModal(true);
    };

    const handleChange = (e) => {
        // setSelectedEmail(e.target.value);
        setSelectedEmail(e);
    };

    const handleCloseSendMail = () => {
        setModal(false);
        resetData();
    };

    const resetData = () => {
        setTimeout(() => {
            setSelectedTemplate(null);
            setSelectedDate(new Date());
            setSendType('Y');
            setSelectedEmail('');
        }, 200);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleMembersSearch();
        }
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    useEffect(() => {
        fetchAllMainCateData();
    }, []);

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        fixedFilters.isCompany = '';
        fixedFilters.sortNm = 'createdDate';
        fixedFilters.sort = 'asc';
        setPage(1);
        fetchMembersData();
    };

    useEffect(() => {
        fetchMembersData();
    }, [page, fixedFilters.isCompany, fixedFilters.sortNm, fixedFilters.sort]);

    const handleSearch = () => {
        fixedFilters = {
            isCompany: filters.isCompany,
            memberId: filters.memberId,
            name: filters.name,
            email: filters.email,
            sortNm: filters.sortNm,
            sort: filters.sort,
            mainCateList: filters.mainCateList,
        };

        if (page === 1) {
            fetchMembersData();
        } else {
            setPage(1);
        }
    };

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}
                    additionalComponent={
                        <div className="flex items-center justify-end gap-2">
                            <SecondaryFormButton type="button" text="메일 템플릿 관리" onClick={() => setTemplateModal(true)} />
                            <SecondaryFormButton type="button" text="메일 발송 예약" onClick={() => handleClickSendMail()} disabled={checkedMembers?.length === 0} />
                        </div>
                    }
                >
                    <ButtonFilter
                        label="구분"
                        value={filters.isCompany}
                        options={isCompanyType}
                        onChange={(value: string) => {
                            setPage(1);
                            setFilters({ ...filters, isCompany: value });
                            fixedFilters.isCompany = value;         
                        }}
                        // onChangeComplete={fetchMembersData}
                    />

                    <ButtonFilter
                        label="정렬 기준"
                        value={filters.sortNm}
                        options={sortNmType}
                        onChange={(value: string) => {
                            setPage(1);
                            setFilters({ ...filters, sortNm: value });
                            fixedFilters.sortNm = value;
                        }}
                        // onChangeComplete={fetchMembersData}
                    />

                    <ButtonFilter
                        label="정렬 방식"
                        value={filters.sort}
                        options={sortType}
                        onChange={(value: string) => {
                            setPage(1);
                            setFilters({ ...filters, sort: value });
                            fixedFilters.sort = value;
                        }}
                        // onChangeComplete={fetchMembersData}
                    />

                    <TextFilter
                        label="아이디"
                        value={filters.memberId}
                        onChange={(value) => setFilters({ ...filters, memberId: value })}
                        placeholder="아이디 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />

                    <TextFilter
                        label="이름"
                        value={filters.name}
                        onChange={(value) => setFilters({ ...filters, name: value })}
                        placeholder="이름 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />

                    <TextFilter
                        label="email"
                        value={filters.email}
                        onChange={(value) => setFilters({ ...filters, email: value })}
                        placeholder="이메일 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />

                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                        <label className="mb-0 min-w-[6.25rem] text-body-sm md:text-body-md font-medium">활동분야</label>
                        <div className="w-full flex-1">
                            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
                                <div className="flex flex-wrap gap-4 md:gap-6">

                                    {allMainCateList?.map((item, index) => (
                                        <label key={index} className="tta-checkbox">
                                            {item.mainCateNm}
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 cursor-pointer"
                                                checked={filters.mainCateList.some((mainCate) => mainCate.mainCateCd === item.mainCateCd)}
                                                onChange={(e) => {
                                                    const updatedMainCateList = e.target.checked
                                                        ? [...filters.mainCateList, { mainCateCd: item.mainCateCd, subCateInfoList: [] }]
                                                        : filters.mainCateList.filter((mainCate) => mainCate.mainCateCd !== item.mainCateCd);

                                                    setFilters((prev) => ({
                                                        ...prev,
                                                        mainCateList: updatedMainCateList,
                                                    }));
                                                    
                                                }}
                                            />

                                            <span className="tta-checkbox--checkmark"></span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* 서브 카테고리 선택 */}
                            {filters.mainCateList.length > 0 && (
                                <div className="mt-4 space-y-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
                                    {allMainCateList
                                        ?.filter((mainCate) => filters.mainCateList.some((item) => item.mainCateCd === mainCate.mainCateCd))
                                        .map((mainCate, index) => (
                                            <div key={index} className="space-y-2">
                                                <h4 className="text-body-sm font-medium text-gray-700 dark:text-gray-300">{mainCate.mainCateNm} 세부 항목</h4>
                                                <div className="flex flex-wrap gap-4 md:gap-6">
                                                    {mainCate.subCateList.map((subCate, subIndex) => (
                                                        <label key={subIndex} className="tta-checkbox">
                                                            {subCate.subCateNm}
                                                            <input
                                                                type="checkbox"
                                                                className="h-4 w-4 cursor-pointer"
                                                                checked={
                                                                    filters.mainCateList
                                                                        .find((item) => item.mainCateCd === mainCate.mainCateCd)
                                                                        ?.subCateInfoList.some((sub) => sub.subCateId === subCate.subCateCd) || false
                                                                }
                                                                onChange={(e) => {
                                                                    const mainCateIndex = filters.mainCateList.findIndex((item) => item.mainCateCd === mainCate.mainCateCd);

                                                                    const updatedMainCateList = [...filters.mainCateList];
                                                                    if (mainCateIndex !== -1) {
                                                                        if (e.target.checked) {
                                                                            updatedMainCateList[mainCateIndex].subCateInfoList.push({
                                                                                subCateId: subCate.subCateCd,
                                                                            });
                                                                        } else {
                                                                            updatedMainCateList[mainCateIndex].subCateInfoList = updatedMainCateList[mainCateIndex].subCateInfoList.filter(
                                                                                (sub) => sub.subCateId !== subCate.subCateCd
                                                                            );
                                                                        }
                                                                    }

                                                                    setFilters((prev) => ({
                                                                        ...prev,
                                                                        mainCateList: updatedMainCateList,
                                                                    }));
                                                                }}
                                                            />
                                                            <span className="tta-checkbox--checkmark"></span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            )}
                        </div>
                    </div>
                </SearchFilter>

                <DataTableWrapper columns={columns} data={membersList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
            </>

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => handleCloseSendMail()}>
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
                                    
                                    <ModalCloseButton handleCloseModal={handleCloseSendMail} />
                                    
                                    <ModalTitle title="메일발송예약" />
                                    
                                    <FormField.Select
                                        label="발신 메일 주소"
                                        name="type"
                                        options={adminInfos.map((admin) => ({
                                            label: admin.email,
                                            value: admin.email,
                                        }))}
                                        value={selectedEmail}
                                        onChange={handleChange}
                                        className="relative z-20"
                                    />

                                    <FormField.Select
                                        label="발송 폼"
                                        name="type"
                                        options={mailTemplates.map((template) => ({
                                            label: template.title,
                                            value: template.mailTemplateId,
                                        }))}
                                        value={selectedTemplate?.mailTemplateId || ''}
                                        onChange={(selectedValue) => {
                                            const selected = mailTemplates.find(
                                                (template) => template.mailTemplateId === selectedValue
                                            );
                                            setSelectedTemplate(selected);
                                        }}
                                    />

                                    <FormField.TextArea
                                        label="폼 제목"
                                        id="content"
                                        value={selectedTemplate ? selectedTemplate.content : ''}
                                        // placeholder="공지 직접입력 시 사용, 웹 에디터"
                                        count={false}
                                        readOnly
                                    />

                                    <FormField.Radio
                                        label="발송 타입"
                                        name="sendType"
                                        options={sendType}
                                        value={sendtype}
                                        onChange={(value) => setSendType(value)}
                                    />

                                    <FormField.Input
                                        label="발송 대상"
                                        name="sendType"
                                        value={`${checkedMembers?.length || 0}명`}
                                        readOnly
                                        count={false}
                                    />

                                    <FormField.DatePicker
                                        label="발송 일자"
                                        value={selectedDate ? selectedDate.toISOString().split('T')[0] : ''}
                                        required 
                                        onChange={(date) => {
                                            setSelectedDate(new Date(date));
                                        }}
                                    />

                                    <FormField.FileAttachmentForm
                                        files={files}
                                        setFiles={setFiles}
                                        activeDeleteFile={activeDeleteFile}
                                        setActiveDeleteFile={setActiveDeleteFile}
                                        handleSetFileDeleteIds={handleSetFileDeleteIds}
                                        accept="*.*"
                                    />

                                    <div className="mt-4 flex flex-col justify-end gap-2 sm:flex-row">
                                        <ListFormButton type="button" text="닫기" onClick={() => handleCloseSendMail()} />
                                        <CreateFormButton type="button" text="예약 발송" onClick={() => setIsCreateModalOpen(true)} />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <MailTemplateForm templateModal={templateModal} setTemplateModal={setTemplateModal} />

            <CheckModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onConfirm={handleCreate}
                type="create"
                title="예약 발송"
                message="예약 발송 하시겠습니까?"
            />

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default SendingMailTable;
