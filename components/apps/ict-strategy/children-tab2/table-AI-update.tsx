import React, { Fragment, useEffect, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import ClassifyDialog from './classify-dialog';
import { useApiPortals } from '@/services/icts';

interface AIUPdateTablelogProps {
    showTaleAI: boolean;
    setShowTaleAI: (show: boolean) => void;
}

const TableAIUpdate = ({ showTaleAI, setShowTaleAI }: AIUPdateTablelogProps) => {
    const [openClassify, setOpenClassify] = useState(false);
    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const [selectAll, setSelectAll] = useState(false);
    const { getLevel } = useApiPortals();
    const [levels, setLevels] = useState<any>([]);
    const upperTableData = [
        {
            no: 1,
            bun1: '-',
            bun2: '-',
            bun3: '-',
            bun4: '-',
            pyo: '-',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0268',
            pyoName: 'A',
            content: 'A1',
            url: 'A3',
            year: '2007',
            service: '-',
            status: '신규',
        },
        {
            no: 2,
            bun1: '-',
            bun2: '-',
            bun3: '-',
            bun4: '-',
            pyo: '-',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0269',
            pyoName: 'B',
            content: 'B2',
            url: 'B3',
            year: '2016',
            service: '-',
            status: '신규',
        },
        {
            no: 3,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'C',
            content: 'C2',
            url: 'C3',
            year: '2018',
            service: '-',
            status: '수정',
        },
        {
            no: 4,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
            status: '수정',
        },
        {
            no: 5,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
            status: '수정',
        },
        {
            no: 6,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
            status: '수정',
        },
        {
            no: 7,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
            status: '수정',
        },
        {
            no: 8,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
            status: '수정',
        },
        {
            no: 9,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
            status: '수정',
        },
    ];

    const lowerTableData = [
        {
            no: 1,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '사물인식',
            pyo: '개념/정의',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'A',
            content: 'A1',
            url: 'A3',
            year: '2007',
            service: '-',
        },
        {
            no: 2,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '행동인식',
            pyo: '유즈케이스/요구사항',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'B',
            content: 'B2',
            url: 'B3',
            year: '2016',
            service: '-',
        },
        {
            no: 3,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'C',
            content: 'C2',
            url: 'C3',
            year: '2018',
            service: '-',
        },
        {
            no: 4,
            bun1: '인공지능 기반',
            bun2: '인지',
            bun3: '시각지능',
            bun4: '영상분석',
            pyo: '참조구조/기능도출',
            pyojun: 'TTA PG413',
            pyoVersion: 'TTAS.KO-10.0267',
            pyoName: 'D',
            content: 'D2',
            url: 'D3',
            year: '2024',
            service: '-',
        },
    ];

    const handleApply = async () => {
        try {
            const response = await getLevel({
                levelId: 1,
                modelId: 1

            });

            if (response) {
                setLevels(response);
                setOpenClassify(true);
            }
        } catch (error) {
            console.error('Failed to get levels:', error);
        }
    };

    const handleSelectAll = (checked: boolean) => {
        setSelectAll(checked);
        if (checked) {
            setSelectedRows(upperTableData.map((item) => item.no));
        } else {
            setSelectedRows([]);
        }
    };

    const handleSelectRow = (checked: boolean, rowNo: number) => {
        if (checked) {
            setSelectedRows([...selectedRows, rowNo]);
        } else {
            setSelectedRows(selectedRows.filter((no) => no !== rowNo));
        }
    };

    useEffect(() => {
        if (selectedRows.length === upperTableData.length) {
            setSelectAll(true);
        } else {
            setSelectAll(false);
        }
    }, [selectedRows]);

    return (
        <>
            <Transition appear show={showTaleAI} as={Fragment}>
                <Dialog as="div" open={showTaleAI} onClose={() => setShowTaleAI(false)} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel className="panel w-auto overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setShowTaleAI(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="space-y-8">
                                        <h1 className="text-center text-2xl font-bold">AI 업데이트</h1>
                                        <div>
                                            <h2 className="mb-4 text-lg font-semibold">업데이트 목록</h2>
                                            <div className="table-responsive max-h-[230px] overflow-y-auto">
                                                <table className="w-full border-collapse">
                                                    <thead>
                                                        <tr className="bg-gray-100">
                                                            <th className="text-nowrap border  p-2">번호</th>
                                                            <th className="text-nowrap border p-2">분류1</th>
                                                            <th className="text-nowrap border p-2">분류2</th>
                                                            <th className="text-nowrap border p-2">분류3</th>
                                                            <th className="text-nowrap border p-2">분류4</th>
                                                            <th className="text-nowrap border p-2">표준분류</th>
                                                            <th className="text-nowrap border p-2">표준화기구</th>
                                                            <th className="text-nowrap border p-2">표준번호</th>
                                                            <th className="text-nowrap border p-2">표준명</th>
                                                            <th className="text-nowrap border p-2">주요내용</th>
                                                            <th className="text-nowrap border p-2">표준URL</th>
                                                            <th className="text-nowrap border p-2">채택연도</th>
                                                            <th className="text-nowrap border p-2">응합서비스</th>
                                                            <th className="text-nowrap border p-2">신규/수정</th>
                                                            <th className="w-10 text-nowrap border p-2">
                                                                <input type="checkbox" className="form-checkbox" checked={selectAll} onChange={(e) => handleSelectAll(e.target.checked)} />
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {upperTableData.map((item, idx) => (
                                                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                                <td className="text-nowrap border p-2 text-center">{item.no}</td>
                                                                <td className="text-nowrap border p-2">{item.bun1}</td>
                                                                <td className="text-nowrap border p-2">{item.bun2}</td>
                                                                <td className="text-nowrap border p-2">{item.bun3}</td>
                                                                <td className="text-nowrap border p-2">{item.bun4}</td>
                                                                <td className="text-nowrap border p-2">{item.pyo}</td>
                                                                <td className="text-nowrap border p-2">{item.pyojun}</td>
                                                                <td
                                                                    className="text-nowrap border p-2"
                                                                    style={{
                                                                        backgroundColor: item.status === '신규' ? '#fff9c2' : 'transparent',
                                                                    }}
                                                                >
                                                                    {item.pyoVersion}
                                                                </td>
                                                                <td
                                                                    className="border p-2"
                                                                    style={{
                                                                        backgroundColor: item.status === '신규' ? '#fff9c2' : 'transparent',
                                                                    }}
                                                                >
                                                                    {item.pyoName}
                                                                </td>
                                                                <td className="text-nowrap border p-2">{item.content}</td>
                                                                <td className="text-nowrap border p-2">{item.url}</td>
                                                                <td className="text-nowrap border p-2">{item.year}</td>
                                                                <td className="text-nowrap border p-2">{item.service}</td>
                                                                <td
                                                                    className="text-nowrap border p-2"
                                                                    style={{
                                                                        backgroundColor: item.status === '신규' ? '#fff9c2' : '#e5eef7',
                                                                    }}
                                                                >
                                                                    {item.status}
                                                                </td>
                                                                <td className="text-nowrap border p-2">
                                                                    <div className="flex items-center justify-center">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-checkbox"
                                                                            checked={selectedRows.includes(item.no)}
                                                                            onChange={(e) => handleSelectRow(e.target.checked, item.no)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="mt-4 flex justify-end space-x-2">
                                                <button
                                                    className="btn btn-success"
                                                    onClick={handleApply}
                                                >
                                                    반영 마치기
                                                </button>
                                                <button className="btn btn-primary">반영</button>
                                            </div>
                                        </div>

                                        <div>
                                            <h2 className="mb-4 text-lg font-semibold">현재 목록</h2>
                                            <div className="table-responsive max-h-[230px] overflow-y-auto">
                                                <table className="w-full border-collapse">
                                                    <thead>
                                                        <tr className="bg-gray-100">
                                                            <th className="text-nowrap border p-2">번호</th>
                                                            <th className="text-nowrap border p-2">분류1</th>
                                                            <th className="text-nowrap border p-2">분류2</th>
                                                            <th className="text-nowrap border p-2">분류3</th>
                                                            <th className="text-nowrap border p-2">분류4</th>
                                                            <th className="text-nowrap border p-2">표준분류</th>
                                                            <th className="text-nowrap border p-2">표준화기구</th>
                                                            <th className="text-nowrap border p-2">표준번호</th>
                                                            <th className="text-nowrap border p-2">표준명</th>
                                                            <th className="text-nowrap border p-2">주요내용</th>
                                                            <th className="text-nowrap border p-2">표준URL</th>
                                                            <th className="text-nowrap border p-2">채택연도</th>
                                                            <th className="text-nowrap border p-2">응합서비스</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {lowerTableData.map((item, idx) => (
                                                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                                <td className="text-nowrap border p-2 text-center">{item.no}</td>
                                                                <td className="text-nowrap border p-2">{item.bun1}</td>
                                                                <td className="text-nowrap border p-2">{item.bun2}</td>
                                                                <td className="text-nowrap border p-2">{item.bun3}</td>
                                                                <td className="text-nowrap border p-2">{item.bun4}</td>
                                                                <td className="text-nowrap border p-2">{item.pyo}</td>
                                                                <td className="text-nowrap border p-2">{item.pyojun}</td>
                                                                <td className="text-nowrap border p-2">{item.pyoVersion}</td>
                                                                <td className="text-nowrap border p-2">{item.pyoName}</td>
                                                                <td className="text-nowrap border p-2">{item.content}</td>
                                                                <td className="text-nowrap border p-2">{item.url}</td>
                                                                <td className="text-nowrap border p-2">{item.year}</td>
                                                                <td className="text-nowrap border p-2">{item.service}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="mt-4 flex justify-end space-x-2">
                                                <button className="btn btn-primary" onClick={() => setShowTaleAI(false)}>
                                                    최종 적용
                                                </button>
                                                <button className="btn btn-outline-dark" onClick={() => setShowTaleAI(false)}>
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
            <ClassifyDialog openCalssify={openClassify} setOpenCalssify={setOpenClassify} showTableAI={true} />
        </>
    );
};

export default TableAIUpdate;
