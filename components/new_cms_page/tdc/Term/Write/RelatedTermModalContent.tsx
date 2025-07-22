import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { Dispatch, SetStateAction, useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setRelatedTerms: Dispatch<SetStateAction<string[]>>;
}

const mockData = [
    {
        id: '00',
        termNumber: '252694-1',
        koTitle: '생성형 AI',
        enTitle: '-',
        mainCategory: '제안용어',
    },
    {
        id: '01',
        termNumber: '252694-1',
        koTitle: '사용중인 개별 디바이스',
        enTitle: '-',
        mainCategory: '제안용어',
    },
    {
        id: '02',
        termNumber: '252694-1',
        koTitle: '보안강화 사이버 보안',
        enTitle: '-',
        mainCategory: '제안용어',
    },
    {
        id: '03',
        termNumber: '252694-1',
        koTitle: '기계 판독 가능 문서',
        enTitle: '-',
        mainCategory: '용어사전',
    },
    {
        id: '04',
        termNumber: '252694-1',
        koTitle: '위협사냥',
        enTitle: '-',
        mainCategory: '용어사전',
    },
    {
        id: '05',
        termNumber: '252694-1',
        koTitle: '서비스형 랜섬웨이',
        enTitle: '-',
        mainCategory: '용어사전',
    },
    {
        id: '06',
        termNumber: '252694-1',
        koTitle: '엔드포인트 탐지 및 대응',
        enTitle: '-',
        mainCategory: '용어사전',
    },
    {
        id: '07',
        termNumber: '252694-1',
        koTitle: '인공지능 반도체',
        enTitle: '-',
        mainCategory: '용어사전',
    },
    {
        id: '08',
        termNumber: '252694-1',
        koTitle: 'MIMO',
        enTitle: '-',
        mainCategory: '제안용어',
    },
    {
        id: '09',
        termNumber: '252694-1',
        koTitle: 'EU 개인정보보호법',
        enTitle: '-',
        mainCategory: '제안용어',
    },
    {
        id: '10',
        termNumber: '252694-1',
        koTitle: '신원 및 접근 관리',
        enTitle: '-',
        mainCategory: '제안용어',
    },
];

const columns = [
    { key: 'checkbox', label: '', width: 'w-[50px]' },
    { key: 'termNumber', label: '번호', width: 'w-[200px]' },
    { key: 'koTitle', label: '국문 표제어', width: 'flex-[1_0_0]' },
    { key: 'enTitle', label: '영문 표제어', width: 'flex-[1_0_0]' },
    { key: 'mainCategory', label: '대분류', width: 'flex-[1_0_0]' },
];

const RelatedTermModalContent = ({ isOpen, onClose, setRelatedTerms }: Props) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, renderCount] = [30, 10];
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    const handleRowSelect = (id: string) => {
        if (selectedRows.includes(id)) {
            return setSelectedRows(selectedRows.filter((row) => row !== id));
        }

        return setSelectedRows([...selectedRows, id]);
    };

    const handleSelectClick = () => {
        setRelatedTerms(selectedRows.map((row) => mockData.find((data) => data.id === row)?.koTitle || ''));
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="관련어 찾기">
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex w-[1228px] items-center ">
                    <h3 className="h-11 w-[60px] content-center">표제어</h3>
                    <Input name="title" className="w-[360px]" placeholder="표제어를 입력하세요." />

                    <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />

                    <h3 className="h-11 w-[60px] content-center">내용</h3>
                    <Input
                        name="searchValue"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[360px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={() => {}}>
                        검색
                    </Button>
                </div>
            </section>

            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <table className="w-[1300px] table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column) => {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        {column.label}
                                    </TableHeaderCell>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {mockData.map((data) => (
                            <TableRowCell
                                key={data.id}
                                data={data}
                                columns={columns}
                                isSelected={selectedRows.includes(data.id.toString())}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                isUnClickable
                            />
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mt-6 flex items-center justify-between">
                {/* TODO: 선택 기능 관련어에 추가 */}
                <Button width="w-[108px]" fontWeight="bold" onClick={handleSelectClick}>
                    선택
                </Button>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className="w-[120px]" />
            </section>
        </ModalLayout>
    );
};

export default RelatedTermModalContent;
