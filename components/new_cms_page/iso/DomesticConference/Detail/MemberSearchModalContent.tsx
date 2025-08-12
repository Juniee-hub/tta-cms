'use client';

import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';

export type MemberSearchModalDataType = {
    id: string;
    userId: string;
    committeeName: string;
    phone: string;
    email: string;
    affiliation: string;
    position: string;
    specialCommittee: string;
    GD: string;
};

const baseMockData = {
    id: '00',
    userId: 'ID',
    committeeName: '위원명',
    phone: '010-0000-0000',
    email: 'test@test.com',
    affiliation: '소속',
    position: '직위',
    specialCommittee: 'JTC1>SC32',
    GD: 'JTC1>SC2',
} as MemberSearchModalDataType;

const mockData = Array.from({ length: 5 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
}));

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setRows: (row: MemberSearchModalDataType) => void;
}

type DropdownItemType = {
    committeeType: string;
    specializedCommitteeType: string;
    keyword: string;
};

const MemberSearchModalContent = ({ isOpen, onClose, setRows }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[60px]' },
        { key: 'userId', label: '아이디', width: 'w-[120px]' },
        { key: 'committeeName', label: '위원명', width: 'flex-[1_0_0]' },
        { key: 'phone', label: '전화번호', width: 'w-[160px]' },
        { key: 'email', label: '대표메일', width: 'w-[160px]' },
        { key: 'affiliation', label: '소속', width: 'w-[120px]' },
        { key: 'position', label: '직위', width: 'w-[120px]' },
        { key: 'specialCommittee', label: '전문위원회', width: 'w-[140px]' },
        { key: 'GD', label: 'GD자격', width: 'w-[140px]' },
        { key: 'select', label: '선택', width: 'w-[86px]', onClick: () => handleSelectClick(selectedRow as MemberSearchModalDataType) },
    ];
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committeeType: '전체',
        specializedCommitteeType: '전체',
        keyword: '전체',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(30);
    const [renderCount, setRenderCount] = useState(10);
    let selectedRow = {} as MemberSearchModalDataType;

    const handleSelectClick = (row: MemberSearchModalDataType) => {
        setRows(row);
        onClose();
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    const labelHandler = (key: keyof DropdownItemType, label: string) => {
        if (dropdownItems[key] === '전체') {
            return label;
        }
        return `${dropdownItems[key]}`;
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="회원찾기">
            <section className="flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex h-11 w-[1228px] items-center">
                    <h3 className="w-24">전문위원회</h3>
                    <Dropdown
                        label={labelHandler('specializedCommitteeType', '위원회 구분')}
                        width="w-[150px]"
                        items={DOMESTIC_CONFERENCE.COMMITTEE_TYPE}
                        currentValue={dropdownItems.committeeType}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committeeType: value })}
                    />
                    <Dropdown
                        label={labelHandler('specializedCommitteeType', '전문위원회')}
                        width="w-[150px]"
                        items={DOMESTIC_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE}
                        currentValue={dropdownItems.specializedCommitteeType}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specializedCommitteeType: value })}
                    />
                </div>
                <div className="flex w-[1228px] items-center border-t border-[#CDD1D9] pt-[10px]">
                    <h3 className="w-24">키워드</h3>
                    <Dropdown
                        label={labelHandler('keyword', '전체')}
                        width="w-[150px]"
                        items={DOMESTIC_CONFERENCE.SEARCH_KEYWORD}
                        currentValue={dropdownItems.keyword}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, keyword: value })}
                    />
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
                            <TableRowCell key={data.id} data={data} columns={columns} onClick={() => (selectedRow = data)} isUnClickable />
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
