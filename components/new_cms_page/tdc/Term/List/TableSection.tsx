'use client';

import NewCmsIconDownload from '@/components/icon/new_cms/icon-download';
import CheckBox from '@/components/new_cms/common/CheckBox';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
// import LinkButton from '@/components/ui/new-cms/LinkButton';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import TermInfoModalContent from './TermInfoModalContent';

type Row = {
    id: string; // 그대로 유지
    wordSeq?: string | number; // 클릭 시 알고 싶은 값
    state: string;
    koTitle: string;
    enTitle: string;
    abbreviation: string;
    mainCategory: string;
    subCategory: string;
    date: string;
    acceptDate: string;
    committee: string;
};

const mockData: Row[] = [
    // 필요 시 wordSeq 채워 사용
];

interface Props {
    totalCount: number;
    selectedRows: string[]; // id 기준 선택 상태
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void; // id 기준
    listData?: Row[];
    allExcelDownLoad?: () => void;
    selectedExcelDownLoad?: () => void;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows, listData = mockData, allExcelDownLoad, selectedExcelDownLoad }: Props) => {
    const path = usePathname();
    const router = useRouter();

    const columns = [
        { key: 'checkbox', label: '', width: 'w-[50px]' },
        { key: 'id', label: 'No', width: 'w-[100px]' },
        { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
        {
            key: 'koTitle',
            label: '국문 표제어',
            width: 'flex-[1_0_0]',
            className: 'text-[#0B50D0] underline cursor-pointer',
            // ⚠️ 여기 onClick 제거! (행 스코프에서 처리)
        },
        { key: 'enTitle', label: '영문 표제어', width: 'flex-[1_0_0]' },
        { key: 'abbreviation', label: '약어', width: 'flex-[1_0_0]' },
        { key: 'mainCategory', label: '대분류', width: 'flex-[1_0_0]' },
        { key: 'subCategory', label: '소분류', width: 'flex-[1_0_0]' },
        { key: 'date', label: '날짜', width: 'flex-[1_0_0]' },
        { key: 'acceptDate', label: '채택일', width: 'flex-[1_0_0]' },
        { key: 'committee', label: '위원', width: 'flex-[1_0_0]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isTermInfoModal, setIsTermInfoModal] = useState(false);

    // ✅ koTitle 클릭 시 이곳에 wordSeq를 저장
    const [clickedWordSeq, setClickedWordSeq] = useState<string | null>(null);

    const allRowIds = useMemo(() => listData.map((d) => String(d.wordSeq)), [listData]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }
        setSelectedRows(allRowIds);
        setIsAllSelected(true);
    };

    const handleExcelDownLoad = () => {
        if (allExcelDownLoad) {
            allExcelDownLoad();
        }
    };

    const handleExcelDownLoadSelected = () => {
        if (selectedRows.length < 1) {
            alert('다운로드 할 데이터를 선택해주세요');
            return;
        }
        if (selectedExcelDownLoad) {
            selectedExcelDownLoad();
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconDownload />} width="w-[148px]" fontWeight="bold" onClick={handleExcelDownLoad}>
                        전체 다운로드
                    </Button>
                    {selectedRows.length > 0 && (
                        <Button leftIcon={<NewCmsIconDownload isSelectDownload />} width="w-[148px]" fontWeight="bold" onClick={handleExcelDownLoadSelected}>
                            선택 다운로드
                        </Button>
                    )}

                    {/*<LinkButton*/}
                    {/*    leftIcon={<NewCmsIconExcel />}*/}
                    {/*    width="w-[133px]"*/}
                    {/*    fontWeight="bold"*/}
                    {/*    href={'#'}*/}
                    {/*    onClick={(e) => {*/}
                    {/*        e.preventDefault();*/}
                    {/*        router.push(`${path}/file-upload`);*/}
                    {/*    }}*/}
                    {/*>*/}
                    {/*    엑셀 업로드*/}
                    {/*</LinkButton>*/}
                </div>
            </div>

            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) =>
                            column.key === 'checkbox' ? (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                </TableHeaderCell>
                            ) : (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            )
                        )}
                    </tr>
                </thead>

                <tbody>
                    {listData.map((row) => (
                        <TableRowCell
                            key={row.id} // id 유지
                            data={row}
                            columns={columns}
                            isSelected={selectedRows.includes(String(row.wordSeq))}
                            onSelect={(id: string | number) => handleRowSelect(String(row.wordSeq))}
                            redirectUrl={`${path}/${row.id}`} // 라우팅도 id 유지
                            onClick={(_, key) => {
                                // ✅ 셀 단위 클릭 이벤트를 key로 구분
                                if (key === 'koTitle') {
                                    if (row.wordSeq != null) {
                                        setClickedWordSeq(String(row.wordSeq)); // ← 여기서 wordSeq 확보
                                    } else {
                                        setClickedWordSeq(null);
                                    }
                                    setIsTermInfoModal(true); // 기존 동작(모달 오픈)
                                } else {
                                    router.push(`${path}/${row.wordSeq}`);
                                }
                            }}
                            // 하이라이트가 필요하면 wordSeq 기준으로 스타일
                            className={clickedWordSeq && String(row.wordSeq) === clickedWordSeq ? 'bg-[#F0F6FF]' : ''}
                        />
                    ))}
                </tbody>
            </table>

            {isTermInfoModal && (
                <TermInfoModalContent
                    isOpen={isTermInfoModal}
                    onClose={() => setIsTermInfoModal(false)}
                    // 모달에 wordSeq 전달
                    wordSeq={clickedWordSeq as string}
                />
            )}
        </section>
    );
};

export default TableSection;
