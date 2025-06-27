import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const baseMockData = {
    termNumber: '252693-1',
    state: '완료',
    koTitle: '기계 판독 가능 문서',
    enTitle: 'machine-readable data',
    abbreviation: '',
    mainCategory: '용어사전',
    date: '2024-05-30',
    committee: '이현중/N·A',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...(i === 0 ? { ...baseMockData, termNumber: '252694-1', enTitle: 'machine-readable document' } : baseMockData),
}));

const keyMappingData = {
    termNumber: { title: '번호', width: 'w-[132px]' },
    state: { title: '상태', width: 'w-[120px]' },
    koTitle: { title: '국문 표제어', width: 'w-[160px]' },
    enTitle: { title: '영문 표제어', width: 'w-[300px]' },
    abbreviation: { title: '약어', width: 'w-[132px]' },
    mainCategory: { title: '대분류', width: 'w-[120px]' },
    date: { title: '날짜', width: 'w-[132px]' },
    committee: { title: '위원', width: 'w-[132px]' },
};

const TermHistoryModalContent = ({ isOpen, onClose }: Props) => {
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="이력조회">
            <div className="border-t border-[#052561]" />
            <table>
                <thead>
                    <tr>
                        {Object.entries(keyMappingData).map(([key, value]) => (
                            <th key={key} className={`${value.width} border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-bold text-[#052561]`}>
                                {value.title}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <tr key={data.termNumber}>
                            {Object.entries(data).map(([key, value]) => (
                                <td key={key} className="border-r border-[#E6E8EA] px-5 py-[10px] text-center text-[15px]">
                                    {value}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </ModalLayout>
    );
};

export default TermHistoryModalContent;
