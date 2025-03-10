'use client';

import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, ReactNode, useEffect, useState } from 'react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { DownloadExcelRequestDTO, GetCompIdRequestDTO, GetCompsRequestDTO, UpdateCompStatusRequestDTO } from '@/types/advisorySystem/parameters';
import { CompLog, Comps, GetCompAppResponse } from '@/types/advisorySystem/types';
import { DeleteFormButton, ListFormButton, UpdateFormButton, SecondaryFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { z } from 'zod';
import { UpdateCmsCompRejectReasonSchema } from '@/types/apps/ict-advisory-system/manage-member/enterprise/schema';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { SecondaryButton, UnderlineButton } from '@/components/common/datatable/button';
import { RegionStatic } from '@/components/apps/ict-advisory-system/static-common/region-static/region-static';

const defaultStats = {
    seoul: 0,
    busan: 0,
    daegu: 0,
    incheon: 0,
    gwangju: 0,
    daejeon: 0,
    ulsan: 0,
    sejong: 0,
    gyeonggi: 0,
    gangwon: 0,
    chungbuk: 0,
    chungnam: 0,
    jeonbuk: 0,
    jeonnam: 0,
    gyeongbuk: 0,
    gyeongnam: 0,
    jeju: 0,
    total: 0,
};

const StatsRegionName = {
    seoul: '서울',
    busan: '부산',
    daegu: '대구',
    incheon: '인천',
    gwangju: '광주',
    daejeon: '대전',
    ulsan: '울산',
    sejong: '세종',
    gyeonggi: '경기',
    gangwon: '강원',
    chungbuk: '충북',
    chungnam: '충남',
    jeonbuk: '전북',
    jeonnam: '전남',
    gyeongbuk: '경북',
    gyeongnam: '경남',
    jeju: '제주',
    total: '총계',
};

const defaultFilters = {
    compName: '',
    name: '',
    username: '',
    compNum: '',
    notApproveFlag: '',
};

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const EnterpriseListTable = () => {
    const [page, setPage] = useState(1);
    const [notApproveFlag, setNotApproveFlag] = useState<string | null>(null);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [comps, setComps] = useState<Comps[]>([]);
    const [checkedComps, setCheckedComps] = useState<number[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [compLog, setCompLog] = useState<CompLog[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [compApp, setCompApp] = useState<GetCompAppResponse>();

    const [selectedCompany, setSelectedCompany] = useState<Comps | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [isHistoryModal, setIsHistoryModal] = useState(false);
    const [isRejectModal, setIsRejectModal] = useState(false);

    const { postGetComps, postGetCompLog, postGetCompApp, postUpdateCompStatus, postCompDownloadExcel, postGetRegionStatistics } = useApiAdvisorySystem();
    const [search, setSearch] = useState('');
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [rejectReason, setRejectReason] = useState<string>('');
    const [regionStatistics, setRegionStatistics] = useState<any>(defaultStats);

    const [errors, setErrors] = useState<Record<string, string>>({});

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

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
            }
            return false;
        }
    };

    const fetchCompsData = async () => {
        let reqDTO: GetCompsRequestDTO = {
            compName: fixedFilters.compName || null,
            compNum: fixedFilters.compNum || null,
            name: fixedFilters.name || null,
            username: fixedFilters.username || null,
            notApproveFlag: notApproveFlag || null,
        };

        try {
            const response = await postGetComps(reqDTO, page - 1, pageSize);
            setComps(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchRegionStatistics = async () => {
        try {
            const response = await postGetRegionStatistics();
            setRegionStatistics(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompLog = async (compId: number) => {
        const reqDTO: GetCompIdRequestDTO = {
            compId: compId,
        };

        try {
            const response = await postGetCompLog(reqDTO, logPage - 1, logPageSize);
            // cateList가 1개 이상일 경우 cateNm만 포함하여 새로운 response.content 생성
            // const newContent = response.content.flatMap((item) => (item.cateList.length > 0 ? item.cateList.map((cate) => ({ ...item, cateNm: cate.cateNm })) : [item]));

            setCompLog(response.content);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompApp = async (compId: number) => {
        const reqDTO: GetCompIdRequestDTO = {
            compId: compId,
        };

        try {
            const response: GetCompAppResponse = await postGetCompApp(reqDTO);

            setCompApp(response[0]);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompDownloadExcelData = async () => {
        let reqDTO: DownloadExcelRequestDTO = {
            compName: fixedFilters.compName || null,
            name: fixedFilters.name || null,
            username: fixedFilters.username || null,
            compNum: fixedFilters.compNum || null,
            notApproveFlag: fixedFilters.notApproveFlag || null,
            compList: checkedComps,
        };

        try {
            const response = await postCompDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업 목록.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateCompAppStatus = async (compId: number, status: number, rejectReason?: string | null) => {
        const reqDTO: UpdateCompStatusRequestDTO = {
            compId: compId,
            status: status,
            rejectReason: rejectReason || null,
        };

        try {
            await postUpdateCompStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleRowClick = (row) => {
        setSelectedCompany(row);
        fetchCompApp(row.compId);
        setShowDetails(true);
    };

    const handleRowClickLog = async (row) => {
        await fetchCompLog(row.compId);
        setSelectedCompany(row);
        setIsHistoryModal(true);
    };

    const handleInitCompLog = () => {
        setIsHistoryModal(false);
        setSelectedCompany(null);
        setLogPage(1);
        setLogPageSize(LOG_PAGE_SIZES[0]);
    };

    const handleConfirmReject = (status: 295 | 296 | 297) => {
        if (!selectedCompany) return;
        const params = {
            compId: selectedCompany.compId,
            status: status,
            rejectReason: rejectReason,
        };
        const isValid = validateForm(UpdateCmsCompRejectReasonSchema, params);
        if (!isValid) return;
        setIsDeleteModalOpen(true);
    };

    const handleUpdateCompAppStatus = async (status: 295 | 296 | 297, message: string) => {
        if (selectedCompany) {
            await updateCompAppStatus(selectedCompany.compId, status, message);
        }
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsRejectModal(false);
        setRejectReason('');
        fetchCompsData();
        setShowDetails(false);
        setSelectedCompany(null);
    };

    const handleDownload = async () => {
        await fetchCompDownloadExcelData();
    };

    const handleSearch = () => {
        fixedFilters = {
            compName: filters.compName,
            compNum: filters.compNum,
            name: filters.name,
            username: filters.username,
            notApproveFlag: filters.notApproveFlag,
        };

        if (page === 1) {
            fetchCompsData();
        } else {
            setPage(1);
        }

        setSearch(search);
        setCheckedComps([]);
        // fetchCompsData();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        fetchRegionStatistics();
    }, []);

    useEffect(() => {
        fetchCompsData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        fetchCompsData();
    }, [page]);

    useEffect(() => {
        fetchCompsData();
        setCheckedComps([]);
    }, [notApproveFlag]);

    useEffect(() => {
        setPage(1);
        setLogPage(1);
    }, [pageSize, logPageSize, notApproveFlag]);

    useEffect(() => {
        if (selectedCompany) {
            fetchCompLog(selectedCompany.compId);
        }
    }, [logPage, logPageSize]);

    const columns = [
        {
            accessor: 'select',
            title: '선택',
            width: 75,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
                        <input
                            type="checkbox"
                            className="h-4 w-4 cursor-pointer"
                            checked={checkedComps.includes(row.compId as number)}
                            onChange={() => {
                                if (checkedComps.includes(row.compId as number)) {
                                    setCheckedComps(checkedComps.filter((compId) => compId !== row.compId as number));
                                } else {
                                    setCheckedComps([...checkedComps, row.compId as number]);
                                }
                            }}
                        />
                        <span className="tta-checkbox--checkmark"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'compName',
            title: '기업명',
            // width: 150,
            textAlign: 'center',
            render: (row) =>
                notApproveFlag === null ? (
                    // <div>{row.compName as ReactNode}</div>
                    // <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                    //     {row.compName as ReactNode}
                    // </div>
                    <UnderlineButton onClick={() => handleRowClick(row)} text={row.compName as ReactNode} />
                ) : (
                    // <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                    //     {row.compName as ReactNode}
                    // </div>
                    <UnderlineButton onClick={() => handleRowClick(row)} text={row.compName as ReactNode} />
                ),
        },
        {
            accessor: 'compNum',
            title: '사업자등록번호',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'cnsutCnt',
            title: '자문받은횟수',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'createDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'statusNm',
            title: '승인여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'historyManagement',
            title: '이력관리',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <SecondaryButton text="이력보기" onClick={() => handleRowClickLog(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Comps>[];

    const columns2 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '자문주제',
            textAlign: 'center',
            render: (row) => <div className="whitespace-normal break-words">{row.title as string}</div>,
        },
        {
            accessor: 'name',
            title: '전문가',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'progressStatusNm',
            title: '진행상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'cnsutDate',
            title: '자문일',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div>
                    {row.cnsutDate?.split('~').map((line, index) => (
                        <div key={index}>
                            {line}
                            {index === 0 && <br />}
                            {index === 0 && '~ '}
                        </div>
                    ))}
                </div>
            ),
        },
        {
            accessor: 'cateNm',
            title: '구분',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div>
                    {row.cateList?.map((item, index) => (
                        <div key={index}>{item.cateNm}</div>
                    ))}
                </div>
            ),
        },
    ] as DataTableColumn<CompLog>[];

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter
                        label="기업명"
                        value={filters.compName}
                        onChange={(value) => setFilters({ ...filters, compName: value })}
                        placeholder="제목 검색어 입력"
                        onKeyPress={handleKeyPress}
                        minWidth="min-w-[7.00rem]"
                    />
                    <TextFilter
                        label="사업자등록번호"
                        value={filters.compNum}
                        onChange={(value) => setFilters({ ...filters, compNum: value })}
                        placeholder="제목 검색어 입력"
                        onKeyPress={handleKeyPress}
                        minWidth="min-w-[7.00rem]"
                    />
                </SearchFilter>

                <div className="mb-4 flex items-center justify-end gap-2">
                    <ListFormButton
                        text={notApproveFlag === null ? '미승인 기업만 보기' : '미승인 기업만 보기 해제'}
                        onClick={() => {
                            setNotApproveFlag(notApproveFlag === null ? 'Y' : null);
                            setPage(1);
                        }}
                    />
                    <SecondaryFormButton text="다운로드" onClick={handleDownload} />
                </div>

                <DataTableWrapper columns={columns} data={comps} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={setPage} />

                <RegionStatic />

                {/* <div className="mt-6 overflow-x-auto">
                    <ModalTitle title="지역별 통계" />
                    <table className="min-w-full divide-y divide-gray-200 text-nowrap">
                        <thead>
                            <tr className="text-center">
                                {Object.keys(regionStatistics).map((region, index) => (
                                    <th key={index} className="border px-4 py-2">
                                        {StatsRegionName[region as keyof typeof StatsRegionName]}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-l border-r text-center">
                                {Object.values(regionStatistics).map((value, index) => (
                                    <td key={index} className="border px-4 py-2">
                                        {Number(value) || 0}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div> */}

                <Transition appear show={isHistoryModal} as={Fragment}>
                    <Dialog as="div" open={isHistoryModal} onClose={handleInitCompLog}>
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
                                    <Dialog.Panel className="panel w-full max-w-[70rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleInitCompLog} />
                                        <ModalTitle title="이력관리" />

                                        <DataTableWrapper columns={columns2} data={compLog} totalRecords={totalRecordsLog} pageSize={logPageSize} page={logPage} onPageChange={setLogPage} />

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton type="button" text="닫기" onClick={handleInitCompLog} />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={showDetails} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDetails}
                        onClose={() => {
                            setShowDetails(false);
                            setSelectedCompany(null);
                        }}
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
                                    <Dialog.Panel className="panel w-full max-w-[70rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setShowDetails(false);
                                                setSelectedCompany(null);
                                            }}
                                        />
                                        <ModalTitle title={'기업 상세'} />
                                        <div className="w-full overflow-x-auto">
                                            <table className="w-full table-fixed border">
                                                <colgroup>
                                                    <col style={{ width: 160, minWidth: 160 }} />
                                                    <col style={{ width: 160, minWidth: 160 }} />
                                                    <col style={{ width: 'auto', minWidth: 200 }} />
                                                </colgroup>
                                                <tbody>
                                                    <tr>
                                                        <th rowSpan={10} className="border-r bg-gray-100 px-4 text-left">
                                                            기업 정보
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">기업명</th>
                                                        <td>{compApp?.compName || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">사업자등록번호</th>
                                                        <td>{compApp?.compNum || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">대표자</th>
                                                        <td>{compApp?.ceoName || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">설립연도</th>
                                                        <td>{compApp?.estbYear || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">상시종업원수</th>
                                                        <td>{compApp?.employeeStatusNm || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">주요제품/서비스</th>
                                                        <td>{compApp?.service || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">홈페이지</th>
                                                        <td>{compApp?.url || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">우편번호</th>
                                                        <td>{compApp?.zipCode || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">주소</th>
                                                        <td>{compApp?.addr || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">사업자등록증</th>
                                                        <td>
                                                            {' '}
                                                            <Image src="/assets/images/image2.png" alt="사업자등록증" className="object-cover" width={129} height={195} />
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th rowSpan={7} className="border-r bg-gray-100 px-4 text-left">
                                                            담당자 정보
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">ID</th>
                                                        <td>{compApp?.memberId || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">이름</th>
                                                        <td>{compApp?.name || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">부서</th>
                                                        <td>{compApp?.department || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">직위</th>
                                                        <td>{compApp?.position || ''}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">유선전화</th>
                                                        <td>{`${compApp?.phoneHead || ''}-${compApp?.phoneMid || ''}-${compApp?.phoneTail || ''}`}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">휴대전화</th>
                                                        <td>{`${compApp?.mobileHead || ''}-${compApp?.mobileMid || ''}-${compApp?.mobileTail || ''}`}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">이메일 주소</th>
                                                        <td>{compApp?.email || ''}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>

                                        <div className="mt-4 flex justify-end gap-2">
                                            <ListFormButton
                                                type="button"
                                                text="목록"
                                                onClick={() => {
                                                    setShowDetails(false);
                                                    setSelectedCompany(null);
                                                }}
                                            />

                                            {compApp?.statusCd === 295 && (
                                                <>
                                                    <DeleteFormButton
                                                        type="button"
                                                        text="반려"
                                                        onClick={() => {
                                                            setIsRejectModal(true);
                                                        }}
                                                    />

                                                    <UpdateFormButton
                                                        type="button"
                                                        text="승인"
                                                        onClick={() => {
                                                            setIsUpdateModalOpen(true);
                                                        }}
                                                    />
                                                </>
                                            )}
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={isRejectModal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={isRejectModal}
                        onClose={() => {
                            setIsRejectModal(false);
                            setErrors({});
                        }}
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
                                    <Dialog.Panel className="panel w-full max-w-[40rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setIsRejectModal(false);
                                                setErrors({});
                                            }}
                                        />

                                        <ModalTitle title="반려사유 입력" />

                                        <textarea
                                            className="form-input flex h-32 flex-col gap-3 rounded border"
                                            placeholder="반려사유를 입력하세요."
                                            value={rejectReason || ''}
                                            onChange={(e) => setRejectReason(e.target.value)}
                                        />
                                        {errors && <ErrorMessage message={errors.rejectReason} />}

                                        <div className="mt-4 flex justify-end gap-2">
                                            <ListFormButton
                                                type="button"
                                                text="취소"
                                                onClick={() => {
                                                    setIsRejectModal(false);
                                                    setErrors({});
                                                }}
                                            />
                                            <DeleteFormButton
                                                type="button"
                                                text="반려"
                                                onClick={() => {
                                                    handleConfirmReject(297);
                                                }}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 수정 확인 모달 */}
                <CheckModal
                    isOpen={isUpdateModalOpen}
                    onClose={() => setIsUpdateModalOpen(false)}
                    onConfirm={() => handleUpdateCompAppStatus(296, '')}
                    title="승인 확인"
                    message="신청 내역을 승인하시겠습니까?"
                    type="create"
                />
                
                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        handleUpdateCompAppStatus(297, rejectReason)
                    }}
                    title="반려 확인"
                    message="신청 내역을 반려하시겠습니까?"
                    type="delete"
                />
            </>
        </div>
    );
};

export default EnterpriseListTable;
