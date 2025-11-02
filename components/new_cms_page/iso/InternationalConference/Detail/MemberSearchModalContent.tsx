'use client';

import { useState, useEffect } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';
import { useIsoCmsCommonApi } from '@/components/new_cms_page/iso/common/api';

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
    const { getCommitteeList } = useIsoCmsCommonApi();
    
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
    const [searchKeyword, setSearchKeyword] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [renderCount, setRenderCount] = useState(10);
    const [committeeData, setCommitteeData] = useState<MemberSearchModalDataType[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    let selectedRow = {} as MemberSearchModalDataType;

    // 위원회 목록 조회
    const fetchCommitteeList = async () => {
        setIsLoading(true);
        try {
            const result = await getCommitteeList({
                searchKeyword,
                searchValue1: dropdownItems.keyword !== '전체' ? dropdownItems.keyword : undefined,
                page: currentPage - 1,
                size: 10,
            });

            // API 응답을 MemberSearchModalDataType 형식으로 변환
            const formattedData = (result.content || []).map((item: any, index: number) => ({
                id: String(item.no || index),
                userId: item.id || '-',
                committeeName: item.name || '-',
                phone: item.phone || '-',
                email: item.email || '-',
                affiliation: item.affiliation || '-',
                position: item.position || '-',
                specialCommittee: item.specialCommittee || '-',
                GD: item.gdQualification || '-',
            }));

            setCommitteeData(formattedData);
            setTotalCount(result.totalElements || 0);
        } catch (error) {
            console.error('위원회 목록 조회 실패:', error);
            setCommitteeData([]);
        } finally {
            setIsLoading(false);
        }
    };

    // 모달 열릴 때 초기 데이터 로드
    useEffect(() => {
        if (isOpen) {
            fetchCommitteeList();
        }
    }, [isOpen, currentPage]);

    const handleSearch = () => {
        setCurrentPage(1); // 검색 시 첫 페이지로 이동
        fetchCommitteeList();
    };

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
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSearch} disabled={isLoading}>
                        {isLoading ? '검색 중...' : '검색'}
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
                        {isLoading ? (
                            <tr>
                                <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                    로딩 중...
                                </td>
                            </tr>
                        ) : committeeData.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                    검색 결과가 없습니다.
                                </td>
                            </tr>
                        ) : (
                            committeeData.map((data) => (
                                <TableRowCell key={data.id} data={data} columns={columns} onClick={() => (selectedRow = data)} isUnClickable />
                            ))
                        )}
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
