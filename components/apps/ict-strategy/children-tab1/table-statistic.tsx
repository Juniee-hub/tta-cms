import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import DatePicker from '@/components/common/datepicker/date-picker';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/icts';
import { GetPopularityEntryResponse, PopularityEntrys } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import Link from 'next/link';
import React, { FC, Fragment, useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ResponsiveTable } from '@/components/ui/ResponsiveTable';
import { SecondaryFormButton } from '@/components/common/button/form';
import { TableCsvDownloader } from '../common/csv-downloader';
import { InternationalView, TTAView } from './DetatilModal';



const Tab1TableStatistic: React.FC = () => {
    const [startDate, setStartDate] = useState<Date>(new Date(new Date().setDate(new Date().getDate() - 30)));
    const [endDate, setEndDate] = useState<Date>(new Date(new Date().toISOString()));

    const [StatisticData, setStatisticData] = useState<PopularityEntrys[]>([]);

    const { getPopularityEntrys, getPopularityEntry } = useApiPortals();

    const [useType, setUseType] = useState<string>('day');

    const [modal, setModal] = useState<boolean>(false);

    const [selectedEntry, setSelectedEntry] = useState<GetPopularityEntryResponse | null>(null);
    const [selectedEntryId, setSelectedEntryId] = useState<number | null>(null);
    const [view, setView] = useState<string>('international');

    const fetchPopularityEntrysData = async () => {
        const request = {
            type: useType,
            startDate: format(new Date(startDate), 'yyyy-MM-dd'),
            endDate: format(new Date(endDate), 'yyyy-MM-dd'),
        };

        try {
            const response = await getPopularityEntrys(request);
            setStatisticData(response);
        } catch (error) {
            console.log('Error fetching data:', error);
        }
    };

    const handleOpenModal = async (entryId: number) => {
        setSelectedEntryId(entryId);
        const request = {
            entryId: entryId,
        };

        try {
            const response = await getPopularityEntry(request);
            setSelectedEntry(response);
            setModal(true);
            // window.open(response.url, '_blank');
        } catch (error) {
            console.log('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchPopularityEntrysData();
    }, [useType, startDate, endDate]);

    useEffect(() => {
        if (selectedEntryId) {
            getPopularityEntry({ entryId: selectedEntryId }).then((data) => {
                if (data.ttaInfoDTO) {
                    setView('tta');
                } else {
                    setView('international');
                }
                setSelectedEntry(data);
            });
        }
    }, [selectedEntryId]);

    

    const columns = [
        {
            accessor: 'stdNum',
            title: '표준번호',
            textAlign: 'center',
            width: 100,
            render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.stdNum}</div>,
        },
        {
            accessor: 'stdName',
            title: '표준명',
            textAlign: 'center',
            width: 350,
            render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.stdName}</div>,
        },
        {
            accessor: 'count',
            title: '조회수',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'manage',
            title: '데이터 확인',
            textAlign: 'center',
            width: 150,
            render: (row) => <EditButton text="데이터 확인" onClick={() => handleOpenModal(row.entryId)} />,
        },
    ] as DataTableColumn<PopularityEntrys>[];

    const studyColumns = [
        { header: '표준번호', key: 'stdNum', align: 'center' },
        { header: '표준명', key: 'stdName', align: 'center ' },
        { header: '제개정일', key: 'updatedDate', type: 'date', align: 'center' },
        { header: '구분', key: 'type', align: 'center' },
        { header: '유효여부', key: 'validFlag', align: 'center' },
        {
            header: 'IPR확약서',
            key: 'iprFileApiPath',
            type: 'link',
            delimiter: '없음',
            align: 'center',
        },
        {
            header: '파일',
            key: 'stdFileApiPath',
            type: 'link',
            delimiter: '없음',
            align: 'center',
        },
    ];

    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold text-gray-900">인기표준데이터 조회</h1>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-gray-700">기간설정 : </span>
                    <DatePicker className="w-32" value={startDate.toISOString()} onChange={(date) => setStartDate(date)} />
                    <span className="text-lg font-semibold text-gray-700">~</span>
                    <DatePicker className="w-32" value={endDate.toISOString()} onChange={(date) => setEndDate(date)} />
                </div>
            </div>

            <div className="mt-2">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-2">
                                {useType === 'day'
                                    ? startDate.getFullYear() + '년 ' + (startDate.getMonth() + 1) + '월 ' + startDate.getDate() + '일'
                                    : useType === 'month'
                                    ? startDate.getFullYear() + '년 ' + (startDate.getMonth() + 1) + '월'
                                    : startDate.getFullYear() + '년'}
                                </div>
                                <span className="text-lg font-semibold text-blue-500">~</span>
                                <div className="flex items-center gap-2">
                                {useType === 'day'
                                    ? endDate.getFullYear() + '년 ' + (endDate.getMonth() + 1) + '월 ' + endDate.getDate() + '일'
                                    : useType === 'month'
                                    ? endDate.getFullYear() + '년 ' + (endDate.getMonth() + 1) + '월'
                                    : endDate.getFullYear() + '년'}
                                </div>
                            </div>
                            <span className="text-black"> 통계를 제공합니다</span>
                        </h1>

                        <div className="flex items-center gap-4">
                            <div className="flex space-x-2">
                                <button className={`tta-btn tta-btn--md ${useType === 'day' ? 'tta-btn-primary' : 'tta-btn-secondary'}`} onClick={() => setUseType('day')}>
                                    일별통계
                                </button>
                                <button className={`tta-btn tta-btn--md ${useType === 'month' ? 'tta-btn-primary' : 'tta-btn-secondary'}`} onClick={() => setUseType('month')}>
                                    월별통계
                                </button>
                                <button className={`tta-btn tta-btn--md ${useType === 'year' ? 'tta-btn-primary' : 'tta-btn-secondary'}`} onClick={() => setUseType('year')}>
                                    연별통계
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <DataTableWrapper columns={columns} data={StatisticData} paginationBool={false} />

                    <div className="mt-4 flex justify-center">
                        <TableCsvDownloader title="인기표준데이터 조회" useType={useType} startDate={format(new Date(startDate), 'yyyy-MM-dd')} endDate={format(new Date(endDate), 'yyyy-MM-dd')} />
                    </div>
                </div>
            </div>

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={() => setModal(false)} />

                                    <ModalTitle title="인기표준데이터 조회" />

                                    <div className="p-tta-krds-8 max-h-[80vh] max-w-full overflow-y-auto overflow-x-hidden">
                                        {view === 'international' && selectedEntry && <InternationalView entryDetail={selectedEntry} />}
                                        {view === 'tta' && selectedEntry && <TTAView entryDetail={selectedEntry} />}
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

// const InternationalView: FC<ViewProps> = ({ selectedEntry }) => {
//     const columns = [
//         {
//             header: 'No',
//             key: 'index',
//             align: 'center',
//             type: 'index',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.index}</div>,
//         },
//         {
//             header: '사업명',
//             key: 'bgprjnm',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.bgprjnm}</div>,
//         },
//         {
//             header: '과제명',
//             key: 'sbjtnm',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.sbjtnm}</div>,
//         },
//         {
//             header: '기획연도',
//             key: 'tstart',
//             type: 'date',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.tstart ? format(new Date(row.tstart), 'yyyy-MM-dd') : '-'}</div>,
//         },
//         {
//             header: '성과유형',
//             key: 'stdgrp',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.stdgrp}</div>,
//         },
//         {
//             header: '성과채택연도',
//             key: 'aprvldt',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.aprvldt ? format(new Date(row.aprvldt), 'yyyy-MM-dd') : '-'}</div>,
//         },
//         {
//             header: '표준특허',
//             key: 'stdopat',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.stdopat}</div>,
//         },
//     ];

//     const keywordColumns = [
//         {header: "No", key: "index", align: "center", type: "index"},
//         {header: "종류", key: "techDiv", align: "center"},
//         {header: "분야", key: "modelName", align: "center"},
//         {header: "버전", key: "version", align: "center"},
//         {header: "표준화 대상 기술명", key: "targetTechName", align: "center"},
//         {header: "중점 표준화 항목명", key: "focusedItemName", align: "center"},
//       ]

//     return (
//         <div className="gap-tta-krds-16 flex flex-col">
//             <div className="gap-tta-krds-8 flex flex-col">
//                 {/* <h3 className="subpage-sub-title">표준 상세 정보</h3> */}
//                 <table className="notice-table table-detail modal-table">
//                     <tbody>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>표준화기구</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry?.stdOrg}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>표준번호</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry?.stdNum}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>표준명</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry?.stdName}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>내용요약</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry?.stdDesc}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>표준 링크</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 <Link href={selectedEntry?.url || ''} target="_blank">
//                                     {selectedEntry?.url || '-'}
//                                 </Link>
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>제정연도</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry?.acceptedYear}
//                             </td>
//                         </tr>
//                         {selectedEntry?.keywords && selectedEntry.keywords.length > 0 && (
//                             <tr>
//                                 <th style={{ width: '200px', minWidth: '200px' }}>표준화 전략 정보</th>
//                                 <td className="max-w-[40rem]" style={{ width: 'calc(100% - 200px)', overflowX: 'auto' }}>
//                                     <ResponsiveTable
//                                         columns={keywordColumns}
//                                         data={selectedEntry.keywords}
//                                         horizontalClassName="notice-table modal-table"
//                                         verticalClassName="notice-table table-detail modal-table"
//                                     />
//                                 </td>
//                             </tr>
//                         )}
//                         {selectedEntry?.studyInfoDTO && selectedEntry.studyInfoDTO.length > 0 && (
//                             <tr>
//                                 <th style={{ width: '200px', minWidth: '200px' }}>표준성과정보</th>
//                                 <td className="max-w-[40rem]" style={{ width: 'calc(100% - 200px)', overflowX: 'auto' }}>
//                                     <ResponsiveTable
//                                         columns={columns}
//                                         data={selectedEntry.studyInfoDTO}
//                                         horizontalClassName="notice-table modal-table"
//                                         verticalClassName="notice-table table-detail modal-table"
//                                     />
//                                 </td>
//                             </tr>
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// const TTAView: FC<ViewProps> = ({ selectedEntry }) => {
//     const columns = [
//         { header: 'No', key: 'index', align: 'center', type: 'index' },
//         { header: '사업명', key: 'bgprjnm', align: 'center', render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.bgprjnm}</div> },
//         { header: '과제명', key: 'sbjtnm', align: 'center', render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.sbjtnm}</div> },
//         {
//             header: '기획연도',
//             key: 'tstart',
//             type: 'date',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.tstart ? format(new Date(row.tstart), 'yyyy-MM-dd') : '-'}</div>,
//         },
//         { header: '성과유형', key: 'stdgrp', align: 'center', render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.stdgrp}</div> },
//         {
//             header: '성과채택연도',
//             key: 'aprvldt',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.aprvldt ? format(new Date(row.aprvldt), 'yyyy-MM-dd') : '-'}</div>,
//         },
//         { header: '표준특허', key: 'stdopat', align: 'center', render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.stdopat}</div> },
//     ];

//     const studyColumns = [
//         {
//             header: '표준번호',
//             key: 'stdNum',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.stdNum}</div>,
//         },
//         {
//             header: '표준명',
//             key: 'stdName',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.stdName}</div>,
//         },
//         {
//             header: '제개정일',
//             key: 'updatedDate',
//             type: 'date',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.updatedDate ? format(new Date(row.updatedDate), 'yyyy-MM-dd') : '-'}</div>,
//         },
//         {
//             header: '구분',
//             key: 'type',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.type}</div>,
//         },
//         {
//             header: '유효여부',
//             key: 'validFlag',
//             align: 'center',
//             render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.validFlag}</div>,
//         },
//         {
//             header: 'IPR확약서',
//             key: 'iprFileApiPath',
//             type: 'link',
//             delimiter: '없음',
//             align: 'center',
//         },
//         {
//             header: '파일',
//             key: 'stdFileApiPath',
//             type: 'link',
//             delimiter: '없음',
//             align: 'center',
//         },
//     ];

//     const keywordColumns = [
//         {header: "No", key: "index", align: "center", type: "index"},
//         {header: "종류", key: "techDiv", align: "center"},
//         {header: "분야", key: "modelName", align: "center"},
//         {header: "버전", key: "version", align: "center"},
//         {header: "표준화 대상 기술명", key: "targetTechName", align: "center"},
//         {header: "중점 표준화 항목명", key: "focusedItemName", align: "center"},
//       ]

//     return (
//         <div className="gap-tta-krds-16 flex flex-col">
//             <div className="gap-tta-krds-8 flex flex-col">
//                 {/* <h3 className="subpage-sub-title">표준 상세 정보</h3> */}
//                 <table className="notice-table table-detail modal-table">
//                     <tbody>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>표준번호</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.stdNum}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>제개정일</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.updatedDate ? format(new Date(selectedEntry.ttaInfoDTO?.updatedDate), 'yyyy-MM-dd') : '-'}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>총페이지</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.totalPage}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>{'한글\n 표준명'}</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.stdNameKr}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>{'영문\n 표준명'}</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.stdNameEng}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>{'한글\n 내용요약'}</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.stdDescKr}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>{'영문\n 내용요약'}</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.stdDescEng}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>{'관련 IPR\n확약서'}</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 {selectedEntry.ttaInfoDTO?.ipr}
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>관련파일</th>
//                             <td className="whitespace-pre-wrap break-keep text-left" style={{ width: 'calc(100% - 200px)' }}>
//                                 <Link href={selectedEntry.ttaInfoDTO?.iprFile || ''} target="_blank">
//                                     {selectedEntry.ttaInfoDTO?.iprFile?.split('/').pop() || '-'}
//                                 </Link>
//                             </td>
//                         </tr>
//                         <tr>
//                             <th style={{ width: '200px', minWidth: '200px' }}>표준 이력</th>
//                             <td className="max-w-[40rem]" style={{ width: 'calc(100% - 200px)', overflowX: 'auto' }}>
//                                 {selectedEntry.ttaInfoDTO?.records && selectedEntry.ttaInfoDTO.records.length > 0 && (
//                                     <ResponsiveTable
//                                         columns={studyColumns}
//                                         data={selectedEntry.ttaInfoDTO.records}
//                                         horizontalClassName="notice-table modal-table"
//                                         verticalClassName="notice-table table-detail modal-table"
//                                     />
//                                 )}
//                             </td>
//                         </tr>
//                     </tbody>
//                 </table>
//             </div>

//             {selectedEntry?.studyInfoDTO && selectedEntry.studyInfoDTO.length > 0 && (
//                 <div className="gap-tta-krds-8 flex flex-col">
//                     <h3 className="subpage-sub-title">표준성과정보</h3>
//                     <ResponsiveTable columns={columns} data={selectedEntry.studyInfoDTO} horizontalClassName="notice-table  modal-table" verticalClassName="notice-table table-detail modal-table" />
//                 </div>
//             )}
//         </div>
//     );
// };

export default Tab1TableStatistic;
