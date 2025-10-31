'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { useGetGroupCodeList } from '../../api';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setCodeGroupCode: Dispatch<SetStateAction<string>>;
    setCodeGroupName: Dispatch<SetStateAction<string>>;
}

const SearchCodeGroupModalContent = ({ isOpen, onClose, setCodeGroupCode, setCodeGroupName }: Props) => {
    const columns = [
        { key: 'groupCode', label: 'No', width: 'w-[100px]' },
        { key: 'groupName', label: '코드그룹명', width: 'flex-[1_0_0]', className: 'cursor-pointer' },
        { key: 'useYn', label: '사용여부', width: 'w-[180px]' },
        { key: 'regDate', label: '등록일', width: 'w-[500px]' },
    ];
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    // API 호출
    const { data, isLoading } = useGetGroupCodeList({
        groupCode: search || undefined,
        page: currentPage - 1, // 0-based index
        size: 10,
    });

    const groupCodeList = data?.result?.codeList?.content || [];
    const totalCount = data?.result?.codeList?.totalElements || 0;
    const totalPages = data?.result?.codeList?.totalPages || 0;

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };

    const onSubmit = () => {
        setCurrentPage(1); // 검색 시 첫 페이지로
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSubmit();
        }
    };

    const onCellClick = (id?: string | number, key?: string) => {
        if (key === 'groupName') {
            const selectedGroup = groupCodeList.find((data) => data.groupCode === id);
            if (selectedGroup) {
                setCodeGroupCode(selectedGroup.groupCode); // API 전달용
                setCodeGroupName(selectedGroup.groupName); // 화면 표시용
                onClose();
            }
        }
    };

    // 테이블 데이터 변환
    const tableData = groupCodeList.map((item) => {
        const date = new Date(item.regDate);
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

        return {
            id: item.groupCode,
            groupCode: item.groupCode,
            groupName: item.groupName,
            useYn: item.useYn === 'Y' ? '사용' : '미사용',
            regDate: formattedDate,
        };
    });

    return (
        <>
            <ModalLayout isOpen={isOpen} onClose={onClose} title="코드그룹 검색">
                <section className="mt-5 flex gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                    <Input 
                        name="search" 
                        placeholder="검색어를 입력하세요." 
                        className="w-[430px]" 
                        value={search} 
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </section>
                <section className="mt-6 flex w-[1228px] flex-col gap-[15px] self-stretch">
                    <div className="flex items-end justify-between self-stretch text-[15px]">
                        <h3 className="font-medium text-[#6D7882]">
                            총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                        </h3>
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
                                    <td colSpan={columns.length} className="h-32 text-center text-[#6D7882]">
                                        로딩 중...
                                    </td>
                                </tr>
                            ) : tableData.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length} className="h-32 text-center text-[#6D7882]">
                                        데이터가 없습니다.
                                    </td>
                                </tr>
                            ) : (
                                tableData.map((data) => (
                                    <TableRowCell key={data.id} data={data} columns={columns} isUnClickable onClick={onCellClick} />
                                ))
                            )}
                        </tbody>
                    </table>
                </section>
                <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
                    <div className="w-[120px]" />
                    <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={tableData.length} />
                    <Button width="w-[120px]" fontWeight="bold" onClick={onClose}>
                        닫기
                    </Button>
                </section>
            </ModalLayout>
        </>
    );
};

export default SearchCodeGroupModalContent;
