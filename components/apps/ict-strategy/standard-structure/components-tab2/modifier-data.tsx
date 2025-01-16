import { DataTable } from 'mantine-datatable';
import React, { useEffect, useState } from 'react';
import ClassificationSystem from './classification-system';
import { useApiPortals } from '@/services/icts';
interface RoadmapData {
    system: string;
    classification: string;
    organization: string;
    number: string;
    name: string;
    contents: string;
    url: string;
    option: string;
    service: string;
    unique: string;
}

const rowData = [
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 1',
        contents: '예시 주요내용 1',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 2',
        contents: '예시 주요내용 2',
        url: '-',
        option: '2015',
        service: '-',
        unique: '-',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 1',
        contents: '예시 주요내용 3',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 2',
        contents: '예시 주요내용 4',
        url: '-',
        option: '2015',
        service: '-',
        unique: '-',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 1',
        contents: '예시 주요내용 5',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 2',
        contents: '예시 주요내용 6',
        url: '-',
        option: '2015',
        service: '-',
        unique: '-',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 1',
        contents: '예시 주요내용 7',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
    },
    {
        system: '정보보안 > 디지털 ID 관 리(인증/인가) > 범용 인증',
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 2',
        contents: '예시 주요내용 8',
        url: '-',
        option: '2015',
        service: '-',
        unique: '-',
    },
];

type ModifierDataProp = {
    onBack: () => void;
};

const ModifierData = ({ onBack }: ModifierDataProp) => {
    const { getLevel, deleteEntry, updateDatas, getUpdateDataLevels, createEntry } = useApiPortals();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [search, setSearch] = useState('');
    const [recordsData, setRecordsData] = useState<any>();
    const [activeClassification, setActiveClassification] = useState<boolean>(false);
    const [levels, setLevels] = useState<any>([]);
    useEffect(() => {
        setPage(1);
    }, [pageSize, search]);

    const handleSearch = (key: string) => {
        if (key.trim() === '') {
            // If search key is empty, clear the records
            setRecordsData([]);
        } else {
            // Otherwise, filter the data based on the search key
            const filteredData = rowData.filter((item) => item.name.toLowerCase().includes(key.toLowerCase()));
            setRecordsData(filteredData);
        }
        setSearch(key); // Update the search state
    };

    const handleBackCurrent = () => {
        setActiveClassification(false);
    };


    const handleGetLevel = async () => {
        try {
            const response = await getLevel({
                levelId: 1,
                modelId: 1

            });

            if (response) {
                setLevels(response);
            }
        } catch (error) {
            console.error('Failed to get levels:', error);
        }
    };

    const handleDeleteEntry = async () => {
        const response = await deleteEntry({
            entryId: 1
        });
        console.log('response api delete entry', response)
    };

    const handleGetUpdateDatas = async () => {
        const response = await updateDatas({
            stdNum: "TTA"
        });
        console.log('response api get update datas', response)
    };

    const handleUpdateDataLevels = async () => {
        const response = await getUpdateDataLevels({
            levelId: 2,
            categoryId: 2
        });
        console.log('response api get update data levels', response)
    };

    const handleCreateEntry = async () => {
        const response = await createEntry({
            modelId: 1,
            levelId1: 1,
            levelId2: 1,
            levelId3: 1,
            levelId4: 1,
            levelId5: 1,
            categoryId: 1,
            stdOrg: "표준화 기구명",
            stdOrg1: "표준화 기구명",
            stdOrg2: "표준화 기구명",
            stdOrg3: "표준화 기구명",
            stdNum: "STD123",
            stdName: "표준명 예시",
            stdDesc: "표준의 주요 내용입니다.",
            url: "http://example.com",
            acceptedYear: "2024",
            fusionService: 1,
            displayOrder: 10
        });
        console.log('response api create entry', response)
    };

    return (
        <>
            {!activeClassification && (
                <div className="pt-5">
                    <h2 className="mb-4 text-lg font-semibold">데이터 수정</h2>
                    <div className="mb-5 flex w-full items-center justify-between">
                        <div className="flex items-center gap-2">
                            <label htmlFor="" className="shrink-0">
                                표준번호
                            </label>
                            <input
                                type="text"
                                className="form-input max-w-52 ltr:rounded-r-none rtl:rounded-l-none"
                                placeholder="검색어 입력"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                            />

                            <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white">
                                검색
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <button type="button" className="btn btn-primary">
                                표준번호로 검색
                            </button>
                            <button type="button" className="btn btn-dark" onClick={() => { setActiveClassification(true); handleGetLevel() }}>
                                분류체계 선택
                            </button>
                        </div>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={rowData}
                            columns={[
                                { accessor: 'system', title: '분류체계', textAlign: 'center' },
                                { accessor: 'classification', title: '표준분류', textAlign: 'center' },
                                { accessor: 'organization', title: '표준화기구', textAlign: 'center' },
                                { accessor: 'number', title: '표준번호', textAlign: 'center' },
                                { accessor: 'name', title: '표준명', textAlign: 'center' },
                                { accessor: 'contents', title: '주요내용', textAlign: 'center' },
                                { accessor: 'url', title: '표준URL', textAlign: 'center' },
                                { accessor: 'option', title: '채낵연도', textAlign: 'center' },
                                { accessor: 'service', title: '융합서비스', textAlign: 'center' },
                                { accessor: 'unique', title: '과제고유번호', textAlign: 'center' },
                                {
                                    accessor: 'actions',
                                    title: '관리',
                                    render: (row: RoadmapData) => (
                                        <div className="flex gap-1 text-nowrap">
                                            <button type="button" className="btn btn-success mx-auto" onClick={() => { }}>
                                                수정
                                            </button>
                                            <button type="button" className="btn btn-danger mx-auto" onClick={() => { }}>
                                                삭제
                                            </button>
                                        </div>
                                    ),
                                    textAlign: 'center',
                                },
                            ]}
                            totalRecords={rowData.length}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            minHeight={250}
                            paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                        />
                    </div>
                    <div className="mt-5 flex justify-center">
                        <button className="btn btn-primary" onClick={onBack}>
                            확인
                        </button>
                    </div>
                </div>
            )}
            {activeClassification && <ClassificationSystem onBack={onBack} onBackSearch={handleBackCurrent} />}
        </>
    );
};

export default ModifierData;
