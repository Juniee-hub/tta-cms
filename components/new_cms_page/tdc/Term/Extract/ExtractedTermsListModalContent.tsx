import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    selectedData: any;
}

const mockData = [
    {
        id: 1,
        term: '빅데이터',
        count: 20,
    },
    {
        id: 2,
        term: 'AI',
        count: 19,
    },
    {
        id: 3,
        term: '블록체인',
        count: 13,
    },
    {
        id: 4,
        term: '빅데이터',
        count: 20,
    },
    {
        id: 5,
        term: 'AI',
        count: 19,
    },
    {
        id: 6,
        term: '블록체인',
        count: 13,
    },
    {
        id: 7,
        term: '빅데이터',
        count: 20,
    },
    {
        id: 8,
        term: 'AI',
        count: 19,
    },
    {
        id: 9,
        term: '블록체인',
        count: 13,
    },

    {
        id: 10,
        term: '블록체인',
        count: 13,
    },
];

const columns = [
    { key: 'term', label: '추출용어', width: 'w-[510px]' },
    { key: 'count', label: '빈도', width: 'w-[200px]' },
];

//TODO: api 데이터 type 정의 후 가져오기 필요
const ExtractedTermsListModalContent = ({ isOpen, onClose, selectedData }: Props) => {
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="추출용어 목록">
            <section className="mb-6 flex items-center justify-between gap-6">
                <h3 className="text-[17px] font-semibold text-[#0B50D0]">파일명 : {selectedData?.fileName}</h3>
                <Button width="w-[120px]" fontWeight="bold" onClick={() => {}} leftIcon={<NewCmsIconExcel />}>
                    엑셀 저장
                </Button>
            </section>
            <table>
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>

            <section className="mt-5 flex justify-center">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default ExtractedTermsListModalContent;
