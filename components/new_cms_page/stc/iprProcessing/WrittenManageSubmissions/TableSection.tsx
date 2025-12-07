import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useMutation } from '@tanstack/react-query';
import Image from 'next/image';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'rn', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'stdNo', label: '관련 번호', width: 'w-full', className: `text-center` },
        { key: 'stdNos', label: '관련 표준명', width: 'w-full', className: `text-center` },
        { key: 'capName', label: '지식재산권자', width: 'w-full', className: `text-center` },
        { key: 'totalCnt', label: '건 수', width: 'w-[100px]', className: `text-center` },
        { key: 'submitDate', label: '제출일', width: 'w-full', className: `text-center` },
    ];

    const { mutateAsync: downloadExcel } = useMutation({
        mutationFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/ipr/promise/excel`;
            const response = await axios.post(apiUrl, {});
            return response.data;
        },
    });

    const onClickSaveExcelButton = async () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
        const excelData = await downloadExcel();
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
                            <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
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
                    return (
                        <TitleTopTableRowCell
                            key={data.id + idx}
                            data={data}
                            columns={columns}
                            redirectUrl={`/apps/STC/iprProcessing/writtenManageSubmissions/detail?promiseNo=${data.promiseNo}`}
                        />
                    );
                })}
            />
        </>
    );
};

export default TableSection;
