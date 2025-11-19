'use client';

import { useEffect, useMemo, useState } from 'react';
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

const DEFAULT_OPTION = '전체';
const DEFAULT_CMT_TYPE = 'A';
const COMMITTEE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_OPTION]: DEFAULT_CMT_TYPE,
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};

const MemberSearchModalContent = ({ isOpen, onClose, setRows }: Props) => {
    const { getCommitteeList } = useIsoCmsCommonApi();

    const columns = useMemo(
        () => [
            { key: 'id', label: 'No', width: 'w-[60px]' },
            { key: 'userId', label: '아이디', width: 'w-[120px]' },
            { key: 'committeeName', label: '위원명', width: 'flex-[1_0_0]' },
            { key: 'phone', label: '전화번호', width: 'w-[160px]' },
            { key: 'email', label: '대표메일', width: 'w-[160px]' },
            { key: 'affiliation', label: '소속', width: 'w-[120px]' },
            { key: 'position', label: '직위', width: 'w-[120px]' },
            { key: 'specialCommittee', label: '전문위원회', width: 'w-[140px]' },
            { key: 'GD', label: 'GD자격', width: 'w-[140px]' },
            { key: 'select', label: '선택', width: 'w-[86px]' },
        ],
        []
    );

    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committeeType: DEFAULT_OPTION,
        specializedCommitteeType: DEFAULT_OPTION,
        keyword: DEFAULT_OPTION,
    });
    const [searchKeyword, setSearchKeyword] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [committeeData, setCommitteeData] = useState<MemberSearchModalDataType[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const renderCount = 10;

    const fetchCommitteeList = async (page: number) => {
        setIsLoading(true);
        try {
            const committeeCode =
                dropdownItems.committeeType !== DEFAULT_OPTION
                    ? COMMITTEE_LABEL_TO_VALUE[dropdownItems.committeeType] ?? DEFAULT_CMT_TYPE
                    : DEFAULT_CMT_TYPE;

            const result = await getCommitteeList({
                searchKeyword: searchKeyword.trim() || undefined,
                searchValue1: dropdownItems.keyword !== DEFAULT_OPTION ? dropdownItems.keyword : undefined,
                cmtType: committeeCode,
                specializedCommittee:
                    dropdownItems.specializedCommitteeType !== DEFAULT_OPTION
                        ? dropdownItems.specializedCommitteeType
                        : undefined,
                page: page - 1,
                size: renderCount,
            });

            const list = result.list || [];
            const formattedData: MemberSearchModalDataType[] = list.map((item, index) => ({
                id: String(item.no ?? index),
                userId: item.cmtNameEng ?? '-',
                committeeName: item.cmtNameKor ?? item.cmtName ?? '-',
                phone: item.phone ?? '-',
                email: item.email ?? '-',
                affiliation: item.councilName ?? '-',
                position: item.position ?? '-',
                specialCommittee: item.cmtName ?? '-',
                GD: item.status ?? '-',
            }));

            const totalElements = result.totalElements ?? formattedData.length ?? 0;
            setCommitteeData(formattedData);
            setTotalPages(Math.max(1, Math.ceil(totalElements / renderCount)));
        } catch (error) {
            console.error('위원회 목록 조회 실패:', error);
            setCommitteeData([]);
            setTotalPages(1);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchCommitteeList(currentPage);
        } else {
            setCommitteeData([]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, currentPage]);

    const handleSearch = () => {
        setCurrentPage(1);
        fetchCommitteeList(1);
    };

    const handleSelectClick = (row: MemberSearchModalDataType) => {
        setRows(row);
        onClose();
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    const labelHandler = (key: keyof DropdownItemType, fallbackLabel: string) => {
        const value = dropdownItems[key];
        return value === DEFAULT_OPTION ? fallbackLabel : value;
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="회원찾기">
            <section className="flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex h-11 w-[1228px] items-center">
                    <h3 className="w-24">전문위원회</h3>
                    <Dropdown
                        label={labelHandler('committeeType', '위원회 구분')}
                        width="w-[150px]"
                        items={DOMESTIC_CONFERENCE.COMMITTEE_TYPE}
                        currentValue={dropdownItems.committeeType}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, committeeType: value }))}
                    />
                    <Dropdown
                        label={labelHandler('specializedCommitteeType', '전문위원회')}
                        width="w-[150px]"
                        items={DOMESTIC_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE}
                        currentValue={dropdownItems.specializedCommitteeType}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, specializedCommitteeType: value }))}
                    />
                </div>
                <div className="flex w-[1228px] items-center border-t border-[#CDD1D9] pt-[10px]">
                    <h3 className="w-24">키워드</h3>
                    <Dropdown
                        label={labelHandler('keyword', '전체')}
                        width="w-[150px]"
                        items={DOMESTIC_CONFERENCE.SEARCH_KEYWORD}
                        currentValue={dropdownItems.keyword}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, keyword: value }))}
                    />
                    <Input
                        name="searchValue"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[360px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        onKeyDown={(e) => {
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
                                <TableRowCell
                                    key={data.id}
                                    data={data}
                                    columns={columns}
                                    onClick={(_, key) => {
                                        if (key === 'select') {
                                            handleSelectClick(data);
                                        }
                                    }}
                                />
                            ))
                        )}
                    </tbody>
                </table>
            </section>

            <section className="mt-6 flex items-center justify-between">
                <div className="w-[120px]" />
                <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <Button width="w-[120px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default MemberSearchModalContent;
