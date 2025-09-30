import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

interface Props {
    mockData: { [key: string]: any }[];

    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: '관련 번호', label: '관련 번호', width: 'w-full', className: `text-center` },
        { key: 'linkText', label: '관련 표준명', width: 'w-full', className: `text-center` },
        { key: '지식재산권자', label: '지식재산권자', width: 'w-full', className: `text-center` },
        { key: '건 수', label: '건 수', width: 'w-[100px]', className: `text-center` },
        { key: '제출일', label: '제출일', width: 'w-full', className: `text-center` },
    ];
    const onClickSaveExcelButton = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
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
                            onClickSaveExcelButton();
                        }}
                    >
                        <Image src="/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} />
                        엑셀 저장
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561]">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
