'use client';

import { useEffect, useState } from 'react';
import YearControlSection from './YearControlSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import YearControlModalContent from './YearControlModalContent';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { message } from 'antd';

const mockData = [
    {
        id: 1,
        op: 'Sample Op Name',
        imCount: 31,
    },
];
type Im3gpp = {
    displayOrder: number;
    year: number;
    opName: string;
    imCnt: number;
};
const IndividualMemberSection = () => {
    const [years, setYears] = useState<string[]>([]);
    const [currentYear, setCurrentYear] = useState('');
    const [submittedYear, setSubmittedYear] = useState('');
    console.log('submittedYear :', submittedYear);
    const [tableData, setTableData] = useState(mockData);
    const [isYearControlModalOpen, setIsYearControlModalOpen] = useState(false);

    const queryClient = useQueryClient();
    const [messageApi, contextHolder] = message.useMessage();

    //NEW
    const { data: yearList, isLoading: isYearLoading } = useQuery({
        queryKey: ['im3gpp-years'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/im3gpp/years`;

            const response = await axios.get(apiUrl);

            return response.data.data.yearList as number[];
        },
    });

    useEffect(() => {
        if (yearList) {
            setYears(yearList.map((year) => year.toString()));
            setCurrentYear(yearList[yearList.length - 1].toString());
            setSubmittedYear(yearList[yearList.length - 1].toString());
        }
    }, [yearList]);

    const { data: imResponse, isLoading: isImResponseLoading } = useQuery({
        queryKey: ['im3gpp', submittedYear],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/im3gpp`;

            const response = await axios.get(apiUrl, {
                params: {
                    ...(submittedYear !== '' && { year: submittedYear }),
                },
            });

            return response.data.data.imList as Im3gpp[];
        },
    });
    useEffect(() => {
        if (imResponse) {
            const transformedData = imResponse.map((item) => ({
                id: item.displayOrder,
                op: item.opName,
                imCount: item.imCnt,
            }));
            setTableData(transformedData);
        }
    }, [imResponse]);

    //TODO: year data, table data 조회 api 후 임시 초기값 세팅 후 api 원본 데이터 변경 필요

    const onConfirm = (message: string, onNext?: () => void) => {
        const confirm = window.confirm(message);
        if (!confirm) {
            return;
        }

        onNext?.();
    };
    const handleOpChange = async () => {
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/im3gpp/update`;
        console.log('submittedYear: ', submittedYear);
        console.log('tableData: ', tableData);
        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
            });

            await axios.post(apiUrl, {
                year: submittedYear,
                opList: tableData.map((item, index) => ({
                    displayOrder: item.id,
                    opName: item.op,
                    imCnt: item.imCount,
                })),
            });

            messageApi.open({
                type: 'success',
                content: '저장되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['im3gpp']);
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러, 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    const actions = {
        add: () => {
            setTableData([
                ...tableData,
                {
                    id: tableData.length + 1,
                    op: '',
                    imCount: 0,
                },
            ]);
        },
        delete: (id: number) => {
            onConfirm('삭제하시겠습니까?', () => {
                setTableData(tableData.filter((item) => item.id !== id));
            });
        },
        //TODO: table data save api 로직 추가 필요
        save: () => {
            handleOpChange();
        },

        InputChange: (id: number, key: string, value: string) => {
            setTableData(tableData.map((item) => (item.id === id ? { ...item, [key]: value } : item)));
        },
        YearDropdownChange: (value: string) => {
            setCurrentYear(value);
        },
        handleYearSubmit: (value: string) => {
            setSubmittedYear(value);
        },
        handleYearControlModal: () => {
            setIsYearControlModalOpen(!isYearControlModalOpen);
        },
        YearControlModalSave: () => {
            onConfirm('저장하시겠습니까?', () => actions.handleYearControlModal());
        },
    };

    if (isYearLoading || isImResponseLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <section>
            {contextHolder}
            <YearControlSection years={years} actions={actions} currentYear={currentYear} />
            <TableSection tableData={tableData} actions={actions} />
            <BottomSection actions={actions} />
            <YearControlModalContent isOpen={isYearControlModalOpen} onClose={() => actions.handleYearControlModal()} years={years} actions={actions} />
        </section>
    );
};
export default IndividualMemberSection;
