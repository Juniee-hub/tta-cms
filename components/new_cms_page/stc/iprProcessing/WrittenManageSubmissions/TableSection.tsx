import { TableContainer } from '@/components/new_cms/stc/container';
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
        { key: '관련 표준명', label: '관련 표준명', width: 'w-full', className: `text-center` },
        { key: '지식재산권자', label: '지식재산권자', width: 'w-full', className: `text-center` },
        { key: '건 수', label: '건 수', width: 'w-[100px]', className: `text-center` },
        { key: '제출일', label: '제출일', width: 'w-full', className: `text-center` },
    ];
    const onClickSaveExcelButton = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
    };

    return (
        <>
            <TableContainer
                variant="titleTop"
                totalCount={totalCount}
                buttons={
                    <>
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
                    </>
                }
                columns={columns.map((column) => {
                    return (
                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                            {column.label}
                        </TitleTopHeadTableCell>
                    );
                })}
                rows={mockData.map((data, idx) => {
                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} onClick={data?.onClick} />;
                })}
            />
        </>
    );
};

export default TableSection;
