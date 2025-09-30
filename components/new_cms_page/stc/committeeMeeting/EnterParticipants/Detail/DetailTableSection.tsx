import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import { TableContainer } from '@/components/new_cms/stc/container';

interface Props {
    mockData: { [key: string]: any }[];
}

const DetailTableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[100px]', className: `text-center` },
        { key: '직책', label: '직책', width: 'w-[100px]', className: `text-center` },
        { key: '성명', label: '성명', width: 'w-[200px]', className: `text-center` },
        { key: '직위', label: '직위', width: 'w-[150px]', className: `text-center` },
        { key: '업체명', label: '업체명', width: 'w-[330px]', className: `text-center` },
        { key: 'isAttend', label: '참석여부', width: 'w-[300px]', className: `text-center` },
        { key: 'isSubmissionContributed', label: '기고서 제출여부', width: 'w-[250px]', className: `text-center` },
        { key: '연속불참횟수', label: '연속불참횟수', width: 'w-[150px]', className: `text-center` },
    ];

    return (
        <>
            <TableContainer
                variant="titleTop"
                columns={columns.map((column) => {
                    return (
                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                            {column.label}
                        </TitleTopHeadTableCell>
                    );
                })}
                rows={mockData.map((data, idx) => {
                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                })}
            />
        </>
    );
};

export default DetailTableSection;
