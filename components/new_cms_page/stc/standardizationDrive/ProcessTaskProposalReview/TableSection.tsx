import { useRouter } from 'next/navigation';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

interface Props {
    mockData: { [key: string]: any }[];
    ids: string[];
    selectedRows: string[];
    onClickRowSelectButton: (id: string) => void;
    onClickSelectAllButton: (id: string[]) => void;
    onClickUnSelectAllButton: () => void;
    totalCount: number;
}

const TableSection = ({ mockData, ids, selectedRows, onClickRowSelectButton, onClickSelectAllButton, onClickUnSelectAllButton, totalCount }: Props) => {
    const router = useRouter();

    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]', className: `text-center` },
        { key: 'rn', label: 'No.', width: 'w-[60px]', className: `text-center` },
        { key: 'proposeNo', label: '제안번호', width: 'w-full', className: `text-center` },
        { key: 'stdSectionName', label: '표준종류', width: 'w-full', className: `text-center` },
        { key: 'proposeName', label: '제안표준명', width: 'w-full', className: `text-center` },
        { key: 'entryDate', label: '제안일자', width: 'w-full', className: `text-center` },
        { key: 'commitCodeSub', label: '관련 표준화위원회', width: 'w-full', className: `text-center` },
        { key: 'entryName', label: '제안자명', width: 'w-full', className: `text-center` },
        { key: 'dealingName', label: '처리단계', width: 'w-full', className: `text-center` },
        // TODO: "검토결과접"일 때 버튼 활성화
        { key: 'dealingName', label: '검토', width: 'w-full', className: `text-center `, },
    ];

    const onClickSaveExcelButton = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
    };
    const onClickResortButton = () => {
        //TODO: 재정렬 기존 ‘출력검색‘
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex items-center gap-[10px]">
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="default"
                        onClick={() => {
                            onClickResortButton();
                        }}
                    >
                        <Image src="/cms/assets/icon/stc/RESET.svg" alt="RESET" width={18} height={18} style={{ height: 'auto' }} unoptimized />
                        재정렬
                    </Button>
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="default"
                        onClick={() => {
                            onClickSaveExcelButton();
                        }}
                    >
                        <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                        엑셀 저장
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TitleTopHeadTableCell
                                        key={column.key}
                                        checkBox={{ ids: ids, selectedRows: selectedRows, onClickSelectAllButton: onClickSelectAllButton, onClickUnSelectAllButton: onClickUnSelectAllButton }}
                                        keyName={column.key}
                                        width={column.width}
                                    >
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
                            } else {
                                return (
                                    <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
                            }
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return (
                            <TitleTopTableRowCell
                                key={data.id + idx}
                                data={data}
                                isSelected={selectedRows.includes(String(data.id))}
                                onSelect={(id: string | number) => onClickRowSelectButton(id.toString())}
                                columns={columns}
                                redirectUrl={`/apps/STC/standardizationDrive/processTaskProposalReview/detail?pk=${data.id}&proposeNo=${data.proposeNo}`}
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
