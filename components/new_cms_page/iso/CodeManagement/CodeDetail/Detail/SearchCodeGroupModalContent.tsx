'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setCodeName: Dispatch<SetStateAction<string>>;
}

const baseMockData = {
    id: '00',
    name: '코드그룹명',
    state: '사용',
    registerDate: 'YYYY-MM-DD',
};

const mockData = Array.from({ length: 5 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
}));

const SearchCodeGroupModalContent = ({ isOpen, onClose, setCodeName }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[100px]' },
        { key: 'name', label: '코드그룹명', width: 'flex-[1_0_0]', className: 'cursor-pointer' },
        { key: 'state', label: '사용여부', width: 'w-[180px]' },
        { key: 'registerDate', label: '등록일', width: 'w-[500px]' },
    ];
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [renderCount, setRenderCount] = useState(10);
    const [totalCount, setTotalCount] = useState(30);

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };

    const onSubmit = () => {};

    const onCellClick = (id?: string | number, key?: string) => {
        if (key === 'name') {
            setCodeName(mockData.find((data) => data.id === id)?.name as string);
            onClose();
        }
    };

    return (
        <>
            <ModalLayout isOpen={isOpen} onClose={onClose} title="코드그룹 검색">
                <section className="mt-5 flex gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                    <Input name="search" placeholder="검색어를 입력하세요." className="w-[430px]" value={search} onChange={(e) => setSearch(e.target.value)} />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </section>
                <section className="mt-6 flex w-[1228px] flex-col gap-[15px] self-stretch">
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
                                <TableRowCell key={data.id} data={data} columns={columns} isUnClickable onClick={onCellClick} />
                            ))}
                        </tbody>
                    </table>
                </section>
                <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
                    <div className="w-[120px]" />
                    <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                    <Button width="w-[120px]" fontWeight="bold" onClick={onClose}>
                        닫기
                    </Button>
                </section>
            </ModalLayout>
        </>
    );
};

export default SearchCodeGroupModalContent;
