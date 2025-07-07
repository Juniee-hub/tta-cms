import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const mockData = {
    first: {
        id: 1,
        title: 'TTA 표준',
        main_use: 'Y',
        data: ['통신망', '교환(02)', '전송(03)', '선로(04)', '단말(05)', '전파통신(06)', '방송(07)', '공통기반(09)', '정보화(10)', '소프트웨어(11)', '정보보호(12)', '통신망응용(08)', '기타'],
        sub_use: 'Y',
    },
    second: {
        id: 2,
        title: 'TTA 표준',
        main_use: 'Y',
        data: ['관리운용', '광통신', '기초', '단말기기', '데이터통신', '무선', '반도체', '방송'],
        sub_use: 'Y',
    },
};

interface ListSectionType {
    id?: number;
    mainCategory: string;
    mainUse: string;
    subCategory: string[];
    subUse: string;
}

const ListSection = ({ mainCategory, mainUse, subCategory, subUse }: ListSectionType) => {
    return (
        <tr className="text-center *:border-r *:border-[#E6E8EA] *:text-[15px]">
            <td>{mainCategory}</td>
            <td>{mainUse}</td>
            <td className="!p-0">
                {subCategory.map((item) => (
                    <div key={item} className="flex h-12 w-full flex-[1_0_0] items-center justify-center border-b border-[#E6E8EA] last:border-b-0">
                        {item}
                    </div>
                ))}
            </td>
            <td>{subUse}</td>
        </tr>
    );
};

const ListAllModalContent = ({ isOpen, onClose }: Props) => {
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="분류코드 전체조회">
            <section className="max-h-[calc(100vh-200px)] w-[1268px] overflow-y-auto">
                <div className="border-t border-[#052561]" />
                <table>
                    <colgroup>
                        <col style={{ width: 'auto' }} />
                        <col style={{ width: '140px' }} />
                        <col style={{ width: 'auto' }} />
                        <col style={{ width: '140px' }} />
                    </colgroup>
                    <thead className="text-[#052561]">
                        <tr className="*:border-b *:border-r *:border-[#E6E8EA] *:bg-[#ECF2FE] *:text-[15px]">
                            <th colSpan={2}>대분류</th>
                            <th colSpan={2}>소분류</th>
                        </tr>
                        <tr className="*:border-r *:border-[#E6E8EA] *:bg-[#ECF2FE] *:text-[15px]">
                            <th>분류명</th>
                            <th>사용여부</th>
                            <th>분류명</th>
                            <th>사용여부</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.values(mockData).map((item) => (
                            <ListSection key={item.id} mainCategory={item.title} mainUse={item.main_use} subCategory={item.data} subUse={item.sub_use} />
                        ))}
                    </tbody>
                </table>
            </section>
        </ModalLayout>
    );
};

export default ListAllModalContent;
