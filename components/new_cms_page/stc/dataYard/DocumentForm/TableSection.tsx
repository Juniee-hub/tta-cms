import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'rn', label: 'No.', width: 'w-[60px]' },
        { key: 'title', label: '제목', width: 'w-[300px]', className: `text-left` },
        { key: 'peCode', label: '작성자 ID', width: 'w-[160px]' },
        { key: 'name', label: '작성자명', width: 'w-[140px]' },
        { key: 'regdate', label: '등록일', width: 'w-[160px]' },
        { key: 'fileDownload', label: '첨부파일', width: 'w-[250px]' },
        { key: 'downloadCnt', label: '다운로드 수', width: 'w-[140px]' },
        { key: 'displayYn', label: '표출여부', width: 'w-[100px]', className: `text-center` },
        { key: 'manage', label: '관리', width: 'w-[180px]', className: `text-center` },
    ];

    return (
        <TableContainer
            variant="titleTop"
            totalCount={totalCount}
            buttons={<></>}
            columns={columns.map((column) => {
                return (
                    <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                        {column.label}
                    </TitleTopHeadTableCell>
                );
            })}
            rows={mockData.map((data, idx) => {
                return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} redirectUrl={`/apps/STC/dataYard/documentForm/detail?idx=${data.idx || data.pk}`} />;
            })}
        />
    );
};

export default TableSection;
