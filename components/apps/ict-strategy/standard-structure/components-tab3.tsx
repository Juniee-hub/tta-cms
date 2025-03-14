'use client';
import DataTableWrapper from '@/components/common/datatable/data-table';
import SearchFilter from '@/components/common/search/search-form';
import RegisterButton from '@/components/common/datatable/register-button';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { FusionServiceEntryResponse, FusionServiceResponse, ModelDropDownResponse } from '@/types/icts/types';
import { FusionServiceEntryRequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { sortBy } from 'lodash';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { EditButton } from '@/components/common/datatable/button';
import { ListFormButton, SearchFormButton, SecondaryFormButton } from '@/components/common/button/form';

const cols = [
    { accessor: 'std_num', title: '표준번호' },
    { accessor: 'std_name', title: '표준명' },
    { accessor: 'std_desc', title: '주요내용' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilters = defaultFilters;

const ComponentsTab3 = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [pageSizeDetail, setPageSizeDetail] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<FusionServiceResponse[]>([]);
    const [modelDropDownData, setModelDropDownData] = useState<ModelDropDownResponse>([]);

    const [showDialog, setShowDialog] = useState(false);

    const [loading, setLoading] = useState(true);
    const { getFusionService, getFusionServiceEntry, getModelDropDown, getFusionEntrysCsv } = useApiPortals();

    const [filters, setFilters] = useState(defaultFilters);
    const [resetfilters, setResetfilters] = useState(false);

    const [fusionentry, setFusionEntry] = useState<FusionServiceEntryResponse[]>([]);
    const [fusionService, setFusionService] = useState<number>(0);
    const [fusionServiceName, setFusionServiceName] = useState<string>('');

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = (await getFusionService()) as unknown as FusionServiceResponse[];
            console.log('API Response:', response); // Debug log
            setRecordsData(response);
        } catch (error) {
            console.error('Failed to fetch fusion service data:', error);
        } finally {
            setLoading(false);
        }
    };

    const getModelDropDownData = async () => {
        const request = {
            upCodeId: 112,
        };

        try {
            const response = await getModelDropDown(request);
            console.log('API Response:', response);
            setModelDropDownData(response);
        } catch (error) {
            console.error('Failed to fetch model drop down data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, pageSize]);

    useEffect(() => {
        getModelDropDownData();
    }, []);

    const handleGetFusionServiceEntry = async (fusionServiceID: number = fusionService) => {
        const request: FusionServiceEntryRequest = {
            fusionService: Number(fusionServiceID),
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        const response = await getFusionServiceEntry(request);
        setFusionEntry(response);

        console.log('API Response:', response); // Debug log
    };

    const handleDownloadClick = () => {
        const link = document.createElement('a');
        link.href = 'industry.csv';
        link.download = `example.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            handleGetFusionServiceEntry();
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
        setResetfilters(true);
        handleGetFusionServiceEntry();
    };

    const handleShowDialog = async (record: FusionServiceResponse) => {
        await handleGetFusionServiceEntry(record.fusionService);
        setShowDialog(true);
    };

    const closeModal = () => {
        setShowDialog(false);
        setTimeout(() => {
            setFusionEntry([]);
            resetFilters();
        }, 200);
    };

    const handleDownloadCsv = async () => {
        try {
            const csvData = await getFusionEntrysCsv(fusionService, fixedFilters.searchType, fixedFilters.keyword);
            // Blob 생성
            const blob = new Blob([csvData], { type: 'text/csv' });

            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${fusionServiceName} 융합서비스 키워드 목록.csv`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Failed to download CSV:', error);
        }
    };

    const main_columns = [
        {
            accessor: 'fusionServiceName',
            title: '키워드',
            textAlign: 'center',
        },
        ...(modelDropDownData?.length > 0
            ? modelDropDownData.map((item) => ({
                  accessor: 'count',
                  title: item.techDivName,
                  textAlign: 'center' as const,
                  render: (record) => {
                      const techInfo = record.techInfos.find((tech) => tech.techDivName === item.techDivName);
                      return <div>{techInfo ? techInfo.count : '-'}</div>;
                  },
              }))
            : []),
        {
            accessor: 'total_standard_information',
            title: '총 해당 표준정보',
            textAlign: 'center',
            render: (record) => {
                const totalCount = record.techInfos.reduce((sum, techInfo) => sum + Number(techInfo.count), 0);
                return <div>{totalCount}</div>;
            },
        },
        {
            accessor: 'details',
            title: '상세목록',
            render: (record) => (
                // <button type="button" className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => {
                //     setFusionService(Number(record.fusionService));
                //     handleShowDialog(record);
                //     }}>
                //     확인
                // </button>
                <EditButton
                    text="확인"
                    onClick={() => {
                        setFusionService(Number(record.fusionService));
                        setFusionServiceName(record.fusionServiceName);
                        handleShowDialog(record);
                    }}
                />
            ),
            textAlign: 'center',
        },
    ] as DataTableColumn<FusionServiceResponse>[];

    const sub_columns = [
        { accessor: 'fusionServiceName', title: '키워드', textAlign: 'center' },
        { accessor: 'techDivIdName', title: '기술분야', textAlign: 'center' },
        {
            accessor: 'stdOrg',
            title: '표준화기구',
            textAlign: 'center',
        },
        { accessor: 'stdNum', title: '표준번호', textAlign: 'center' },
        { accessor: 'stdName', title: '표준명', textAlign: 'center' },
        { accessor: 'stdDesc', title: '주요내용', textAlign: 'center' },
    ] as DataTableColumn<FusionServiceEntryResponse>[];

    return (
        <>
            <div className="pt-5">
                <h1 className="text-xl font-bold text-gray-900 mb-4 pt-1">융합서비스 키워드 관리</h1>
                {loading ? (
                    <div className="flex min-h-[200px] items-center justify-center">
                        <span className="text-primary">Loading...</span>
                    </div>
                ) : (
                    <DataTableWrapper data={recordsData} columns={main_columns} paginationBool={true} />
                )}
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={closeModal} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-6xl overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={closeModal} />

                                        <ModalTitle title={'키워드 별 상세 표준 정보 목록'} />

                                        {/* Filter and Search Section */}
                                        <div className="panel mt-0">
                                            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                                                <SearchConditionFilter
                                                    label="검색 조건"
                                                    searchType={filters.searchType}
                                                    keyword={filters.keyword}
                                                    options={cols}
                                                    onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                                                    onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                                                    onKeyPress={handleKeyPress}
                                                />
                                            </SearchFilter>

                                            <DataTableWrapper
                                                data={fusionentry}
                                                columns={sub_columns}
                                                paginationBool={true}
                                                div_classname="datatables overflow-x-auto"
                                                div_style={{ maxHeight: '520px', overflowY: 'auto' }}
                                            />
                                        </div>

                                        {/* Buttons */}
                                        <div className="my-4 flex flex-col items-center justify-center gap-2 sm:flex-row">
                                            <SecondaryFormButton text="데이터 목록 다운로드" onClick={handleDownloadCsv} />
                                            <SearchFormButton text="확인" onClick={closeModal} />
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

export default ComponentsTab3;
