'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { GD } from '@/lib/data/iso/dropdown';

const baseMockData = {
    id: '00',
    name: '회원명',
    specializedCommittee: '전문위원회',
    wg: 'WG',
    memberType: '전문위원',
    affiliation: '소속명',
    userId: '아이디명',
    email: '이메일',
};

const mockData = Array.from({ length: 5 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'name', label: '회원명', width: 'flex-[1_0_0]' },
    { key: 'specializedCommittee', label: '전문위원회', width: 'w-[160px]' },
    { key: 'wg', label: 'WG', width: 'w-[120px]' },
    { key: 'memberType', label: '회원구분', width: 'w-[140px]' },
    { key: 'affiliation', label: '소속', width: 'w-[160px]' },
    { key: 'userId', label: '아이디', width: 'w-[160px]' },
    { key: 'email', label: 'E-Mail', width: 'flex-[1_0_0]' },
];

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setMemberName: Dispatch<SetStateAction<string>>;
}

const MemberSearchModalContent = ({ isOpen, onClose, setMemberName }: Props) => {
    const [searchKeyword, setSearchKeyword] = useState('전체');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(30);
    const [renderCount, setRenderCount] = useState(10);

    const handleSelectClick = (name: string) => {
        setMemberName(name);
        onClose();
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="회원찾기">
            <section className="flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex w-[1228px] items-center ">
                    <Dropdown label={searchKeyword} width="w-[150px]" items={GD.SEARCH_KEYWORD} currentValue={searchKeyword} onChangeValue={(value) => setSearchKeyword(value)} />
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
                            <TableRowCell key={data.id} data={data} columns={columns} onClick={() => handleSelectClick(data.name)} />
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mt-6 flex items-center justify-between">
                <div className="w-[120px]" />
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <Button width="w-[120px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default MemberSearchModalContent;
