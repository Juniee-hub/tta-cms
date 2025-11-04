import { useState, useMemo } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { useGetMentorList } from '../../hooks';

const columns = [
    { key: 'id', label: 'No', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'affiliationPart', label: '소속기관구분', width: 'flex-[1_0_0]' },
    { key: 'standardizationOrg', label: '활동 표준화 기구', width: 'flex-[1_0_0]' },
    { key: 'activityField', label: '활동 분야', width: 'flex-[1_0_0]' },
    { key: 'action', label: '', width: 'flex-[1_0_0]' },
];

const MentorModalContent = ({ onClose, setSearchMentorValue }: { onClose: () => void; setSearchMentorValue: (value: string) => void }) => {
    const [searchValue, setSearchValue] = useState('');
    const { data: mentorList, isLoading } = useGetMentorList();

    // 검색 필터링
    const filteredData = useMemo(() => {
        if (!mentorList) return [];
        if (!searchValue.trim()) return mentorList;

        return mentorList.filter((mentor) =>
            mentor.nm.toLowerCase().includes(searchValue.toLowerCase()) ||
            mentor.unit.toLowerCase().includes(searchValue.toLowerCase()) ||
            mentor.actArea1.toLowerCase().includes(searchValue.toLowerCase())
        );
    }, [mentorList, searchValue]);

    // API 데이터를 테이블 형식으로 변환
    const tableData = filteredData.map((item, index) => ({
        id: item.expSeq.toString(),
        name: item.nm,
        affiliation: item.unit,
        affiliationPart: item.unitOrgCd,
        standardizationOrg: item.actStndOrg1,
        activityField: item.actArea1,
    }));

    return (
        <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
            <section className="mb-6 mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex w-full gap-[10px] *:h-11">
                    <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                    <Input 
                        name="searchValue" 
                        placeholder="이름, 소속, 활동분야로 검색" 
                        className="flex-[1_0_0]" 
                        value={searchValue} 
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                // 검색은 자동으로 필터링됨
                            }
                        }}
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={() => setSearchValue(searchValue)}>
                        검색
                    </Button>
                </div>
            </section>

            <div className="mb-4 text-[15px] text-[#6D7882]">
                총 <span className="font-bold text-[#0B50D0]">{tableData.length}</span>개
            </div>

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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="h-[200px] text-center">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-[200px] text-center">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((data) => (
                            <TableRowCell key={data.id} data={data} columns={columns} isUnClickable>
                                <Button
                                    width="w-[100px]"
                                    fontWeight="bold"
                                    onClick={() => {
                                        setSearchMentorValue(`${data.name} (${data.affiliation})`);
                                        onClose();
                                    }}
                                >
                                    선택
                                </Button>
                            </TableRowCell>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default MentorModalContent;
