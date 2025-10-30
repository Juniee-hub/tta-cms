import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';

const baseMockData = {
    id: '000',
    name: '이름',
    position: '직위명',
    affiliation: 'LG Innotek',
    affiliationPart: '대기업',
    activityField: '이동통신',
    email: '이메일',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `00${i}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'affiliationPart', label: '소속기관부분', width: 'flex-[1_0_0]' },
    { key: 'activityField', label: '세부활동분야', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'action', label: '', width: 'flex-[1_0_0]' },
];

const MentorModalContent = ({ onClose, setSearchMentorValue }: { onClose: () => void; setSearchMentorValue: (value: string) => void }) => {
    const [searchValue, setSearchValue] = useState('');
    return (
        <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
            <section className="mb-6 mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex w-full gap-[10px] *:h-11">
                    <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                    <Input name="searchValue" placeholder="입력" className="flex-[1_0_0]" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={() => {}}>
                        검색
                    </Button>
                </div>
            </section>

            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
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
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable>
                            <Button
                                width="w-[100px]"
                                fontWeight="bold"
                                onClick={() => {
                                    setSearchMentorValue(data.name);
                                    onClose();
                                }}
                            >
                                선택
                            </Button>
                        </TableRowCell>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MentorModalContent;
