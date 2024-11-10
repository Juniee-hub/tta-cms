'use client';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import 'tippy.js/dist/tippy.css';
const rowData = [
    {
        bannerId: '1',
        order: '01',
        bannerName: '메인배너 테스트 1',
        link: 'http://TTA.co.kr',
        text: 'TTA통합표준정보서비스 ICT 표준화의 기본 ICT기술 표준화를 선도하는 TTA의 통합 표준정보 서비스 입니다.',
        date: '2024-10-17',
        imageUrl: '/assets/images/bn1.png',
    },
    {
        bannerId: '2',
        order: '02',
        bannerName: '메인배너 테스트 2',
        link: 'http://TTA.example.co.kr',
        text: 'TTA통합표준정보서비스 ICT 표준화의 기본 ICT기술 표준화를 선도하는 TTA의 통합 표준정보 서비스 입니다.',
        date: '2024-10-17',
        imageUrl: '/assets/images/bn2.png',
    },
];

type RowData = {
    bannerGroup: string;
    bannerName: string;
    link: string;
    order: string;
    text1: string;
    text2: string;
    text3: string;
    image: string;
    status: string;
};

const MainBannerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const initialRecords = rowData.slice(0, pageSize);
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);


    const handleRowClick = () => {
        setShowDetailTable(!showDetailTable);
    };

    const handleRowEditClick = (record) => {
        setSelectedRow(record);
        setFormData({
            bannerGroup: "",
            bannerName: record.bannerName,
            link: record.link,
            order: record.order,
            text1: record.text,
            text2: "",
            text3: "",
            image: record.imageUrl,
            status: "active",
        });
        setShowDetailTable(true);
    };

    const [formData, setFormData] = useState({
        bannerGroup: '',
        bannerName: '',
        link: '',
        order: '',
        text1: '',
        text2: '',
        text3: '',
        image: '',
        status: 'active',
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                bannerGroup: "",
                bannerName: selectedRow.bannerName,
                link: selectedRow.link,
                order: selectedRow.order,
                text1: selectedRow.text1,
                text2: selectedRow.text2,
                text3: selectedRow.text3,
                image: selectedRow.image,
                status: "active",
            });
        }
    }, [selectedRow]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };



    return (
        <div className="panel mt-6">
            {!showDetailTable ? (
                <>
                    <div className="mb-4 flex items-center justify-end">
                        <button className="mt-4 px-4 py-2 flex gap-2 border rounded-md bg-blue-600 text-white" onClick={handleRowClick}>
                            <IconPlus />
                            <span>등록</span>
                        </button>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={rowData}
                            columns={[
                                {
                                    accessor: 'bannerId',
                                    title: '배너ID',
                                },
                                {
                                    accessor: 'order',
                                    title: '순번',
                                },
                                {
                                    accessor: 'bannerName',
                                    title: '배너명',
                                },
                                {
                                    accessor: 'link',
                                    title: '링크',
                                    render: (record) => (
                                        <a href={record.link} target="_blank" rel="noopener noreferrer">
                                            {record.link}
                                        </a>
                                    ),
                                },
                                {
                                    accessor: 'text',
                                    title: '텍스트',
                                },
                                {
                                    accessor: 'date',
                                    title: '등록일',
                                },
                                {
                                    accessor: 'imageUrl',
                                    title: '이미지',
                                    render: (record) => (
                                        <img src={record.imageUrl} alt={record.bannerName} className="h-16 w-32 object-cover mx-auto" />
                                    ),
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    render: (record) => (
                                        <div className="flex h-7 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600" onClick={() => handleRowEditClick(record)}>
                                            <button
                                                className="font-semibold text-white"
                                            >
                                                수정
                                            </button>
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'delete',
                                    title: '삭제',
                                    render: (record) => (
                                        <div className="flex h-7 w-12 items-center justify-center rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                            <button
                                                className="font-semibold text-white"
                                            >
                                                삭제
                                            </button>
                                        </div>
                                    ),
                                },
                            ]}
                            highlightOnHover
                            minHeight={200}
                            withColumnBorders
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-5 sm:gap-px bg-gray-200 mb-8 p-2 sm:p-0">
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">배너그룹</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <select
                                name="bannerGroup"
                                value={formData.bannerGroup}
                                onChange={handleInputChange}
                                className="border w-full sm:w-[20rem] border-gray-300 p-2 rounded focus:outline-none"
                            >
                                <option value="">배너그룹 선택</option>
                                <option value="group1">Group 1</option>
                                <option value="group2">Group 2</option>
                            </select>
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">배너명</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.bannerName}
                                readOnly
                                placeholder="배너명 입력"
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">링크</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.link}
                                placeholder="링크 주소 입력"
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">순서</div>
                        <div className="col-span-4 flex flex-col sm:flex-row p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.order}
                                placeholder="0"
                                className="w-full sm:w-[20rem] h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                            <span className="text-sm mt-2 sm:mt-0 sm:ml-2">*숫자가 높을수록 먼저 출력됩니다.</span>
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">텍스트1</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.text1}
                                placeholder="텍스트 입력"
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">텍스트2</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.text2}
                                placeholder="텍스트 입력"
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">텍스트3</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.text3}
                                placeholder="텍스트 입력"
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 col-span-1 sm:col-span-5 p-2 font-semibold flex items-center justify-center text-center border-r">텍스트 추가 +</div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">이미지</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="border border-gray-300 p-2 rounded w-full"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">표출여부</div>
                        <div className="col-span-4 p-2 bg-white flex flex-col sm:flex-row items-start sm:items-center border-b border-r gap-2">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="status"
                                    value="active"
                                    checked={formData.status === 'active'}
                                    onChange={handleInputChange}
                                    className="mr-2"
                                />
                                표출함
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="status"
                                    value="inactive"
                                    checked={formData.status === 'inactive'}
                                    onChange={handleInputChange}
                                    className="mr-2"
                                />
                                표출안함
                            </label>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-end items-center my-4 gap-2">
                        <button type="button" className="border rounded-md px-5 py-1.5 w-full sm:w-auto">
                            목록
                        </button>
                        <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto" onClick={handleRowClick}>
                            등록
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default MainBannerListTable;
