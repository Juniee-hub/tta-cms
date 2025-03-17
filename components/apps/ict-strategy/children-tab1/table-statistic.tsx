import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import DatePicker from '@/components/common/datepicker/date-picker';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/icts';
import { GetPopularityEntryResponse, PopularityEntrys } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import Link from 'next/link';
import React, { Fragment, useEffect, useState } from 'react';

const Tab1TableStatistic: React.FC = () => {
    const [today, setToday] = useState<Date>(new Date(new Date().toISOString()));

    const [StatisticData, setStatisticData] = useState<PopularityEntrys[]>([]);

    const { getPopularityEntrys, getPopularityEntry } = useApiPortals();

    const [useType, setUseType] = useState<string>('day');

    const [modal, setModal] = useState<boolean>(false);

    const [selectedEntry, setSelectedEntry] = useState<GetPopularityEntryResponse | null>(null);

    const fetchPopularityEntrysData = async () => {
        const request = {
            type: useType,
            date: today.toISOString().split('T')[0].replace(/-/g, ''),
        };

        try {
            const response = await getPopularityEntrys(request);
            setStatisticData(response);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleOpenModal = async (entryId: number) => {
        const request = {
            entryId: entryId,
        };

        try {
            const response = await getPopularityEntry(request);
            setSelectedEntry(response);
            setModal(true);
            // window.open(response.url, '_blank');
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchPopularityEntrysData();
    }, [useType]);

    const columns = [
        {
            accessor: 'stdNum',
            title: '표준번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'stdName',
            title: '표준명',
            textAlign: 'center',
            width: 200,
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
                    <DatePicker className="w-32" value={today.toISOString()} onChange={(date) => setToday(date)} />
                </div>
            </div>

            <div className="mt-2">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            {useType === 'day'
                                ? today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월 ' + today.getDate() + '일'
                                : useType === 'month'
                                ? today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월'
                                : today.getFullYear() + '년'}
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

                    {/* <div className="mt-4 flex justify-center">
                        <button type="button" className="tta-btn-primary tta-btn tta-btn--md">
                            데이터 다운로드
                        </button>
                    </div> */}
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

                                    {/* 표준 상세 정보 */}
                                    <div>
                                        <table className="notice-table table-detail modal-table">
                                            <tbody>
                                                <tr>
                                                    <th>표준기구</th>
                                                    <td className="whitespace-normal">{selectedEntry?.stdOrg}</td>
                                                </tr>
                                                <tr>
                                                    <th>표준번호</th>
                                                    <td className="whitespace-normal">{selectedEntry?.stdNum}</td>
                                                </tr>
                                                <tr>
                                                    <th>표준명</th>
                                                    <td className="whitespace-normal">{selectedEntry?.stdName}</td>
                                                </tr>
                                                <tr>
                                                    <th>내용요약</th>
                                                    <td className="whitespace-normal">{selectedEntry?.stdDesc}</td>
                                                </tr>
                                                <tr>
                                                    <th>표준URL</th>
                                                    <td className="whitespace-normal">
                                                        <Link href={selectedEntry?.url || ''} target="_blank">
                                                            {selectedEntry?.url || '-'}
                                                        </Link>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th>채택연도</th>
                                                    <td>{selectedEntry?.acceptedYear}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* 표준 전략 정보 */}
                                    {/* <div className="mt-6">
                                        <div className="mb-2 bg-[#0053a0] px-3 py-2 text-white">표준의 전략 정보</div>
                                        <table className="w-full border-collapse">
                                            <thead>
                                                <tr>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">No</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">종류</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">분야</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">버전</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">표준화 대상 기술명</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">중점 표준화 항목명</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">1</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">로드맵</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">인공지능</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">Ver.2024</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">기술명 1</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">항목명</td>
                                                </tr>
                                                <tr>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">2</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">전략맵</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">인공지능</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">Ver.2025</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">기술명 1</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">항목명</td>
                                                </tr>
                                                <tr>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">3</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">전략맵</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">인공지능</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">Ver.2026</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">기술명 1</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">항목명</td>
                                                </tr>
                                                <tr>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">4</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">전략맵</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">인공지능</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">Ver.2027</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">기술명 1</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">항목명</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div> */}

                                    {/* 표준 상황 정보 */}
                                    {/* <div className="mt-6">
                                        <div className="mb-2 bg-[#0053a0] px-3 py-2 text-white">표준 상황 정보</div>
                                        <table className="w-full border-collapse">
                                            <thead>
                                                <tr>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">No</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">사업명</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">과제명</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">기획연도</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">상황유형</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">상황 채택연도</th>
                                                    <th className="border border-gray-300 bg-gray-100 px-3 py-2">표준동향</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">1</td>
                                                    <td className="whitespace-normal border border-gray-300 px-3 py-2">한국전자통신연구원구독발지원사업</td>
                                                    <td className="whitespace-normal border border-gray-300 px-3 py-2">
                                                        순치도학습 인지지능 환친기술 및 이에 기반한 의공학 지원용 한국어 튜터링 서비스 개발
                                                    </td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">2019년</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">표준갭개발</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">2022년</td>
                                                    <td className="border border-gray-300 px-3 py-2 text-center">비추진</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div> */}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default Tab1TableStatistic;
