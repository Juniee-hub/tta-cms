import { useState } from 'react';
import YearControlSection from './YearControlSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import YearControlModalContent from './YearControlModalContent';

const mockData = [
    {
        id: 1,
        op: 'ARIB',
        imCount: 31,
    },
    {
        id: 2,
        op: 'ARIB',
        imCount: 65,
    },
    {
        id: 3,
        op: 'CCSA',
        imCount: 155,
    },
    {
        id: 4,
        op: 'ETSI',
        imCount: 441,
    },
    {
        id: 5,
        op: 'TDSI',
        imCount: 55,
    },
    {
        id: 6,
        op: 'TTA',
        imCount: 28,
    },
    {
        id: 7,
        op: 'TTC',
        imCount: 11,
    },
];

const IndividualMemberSection = () => {
    const [currentYear, setCurrentYear] = useState('예정');
    //TODO: year data, table data 조회 api 후 임시 초기값 세팅 후 api 원본 데이터 변경 필요
    const [tableData, setTableData] = useState(mockData);
    const [years, setYears] = useState(['2019', '2020', '2021', '2022', '2023']);
    const [isYearControlModalOpen, setIsYearControlModalOpen] = useState(false);

    const onConfirm = (message: string, onNext?: () => void) => {
        const confirm = window.confirm(message);
        if (!confirm) {
            return;
        }

        onNext?.();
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
            onConfirm('저장하시겠습니까?');
        },

        InputChange: (id: number, key: string, value: string) => {
            setTableData(tableData.map((item) => (item.id === id ? { ...item, [key]: value } : item)));
        },
        YearDropdownChange: (value: string) => {
            setCurrentYear(value);
        },
        handleYearControlModal: () => {
            setIsYearControlModalOpen(!isYearControlModalOpen);
        },
        //TODO: modal data save api 추가 필요
        YearControlModalSave: () => {
            onConfirm('저장하시겠습니까?', () => actions.handleYearControlModal());
        },
    };
    return (
        <section>
            <YearControlSection years={years} actions={actions} currentYear={currentYear} />
            <TableSection tableData={tableData} actions={actions} />
            <BottomSection actions={actions} />
            <YearControlModalContent isOpen={isYearControlModalOpen} onClose={() => actions.handleYearControlModal()} years={years} actions={actions} />
        </section>
    );
};
export default IndividualMemberSection;
