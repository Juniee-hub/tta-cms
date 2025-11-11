'use client';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    iprPromiseDetail: any
}
export default function SideTableSection({ iprPromiseDetail }: Props) {
    const TITLE = `해당 지식 재산권 : 총 (${iprPromiseDetail?.contentList?.length ?? 0})건`;
    const TableTop = () => {
        const columns = [
            { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
            { key: 'chulNo', label: '출원번호', width: 'w-[227px]', className: `text-center` },
            { key: 'entryNo', label: '등록번호', width: 'w-[227px]', className: `text-center` },
            { key: 'iprName', label: '지식재산권의 명칭', width: 'w-[826px]', className: `text-left` },
            { key: 'chulNation', label: '출원국', width: 'w-[200px]', className: `text-center` },
        ];


        const mockDataWithId = (iprPromiseDetail?.contentList ?? []).map((item, idx) => ({
            ...item,
            id: 0 + 1 + idx,
        }));

        return (
            <>
                <TableContainer
                    variant="titleTop"
                    buttons={<></>}
                    className="mt-0"
                    theadClassName="border-none"
                    columns={columns.map((column) => {
                        return (
                            <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                {column.label}
                            </TitleTopHeadTableCell>
                        );
                    })}
                    rows={mockDataWithId.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                />
            </>
        );
    };

    return (
        <div>
            <SectionTitle isSub={true}>{TITLE}</SectionTitle>
            <TableTop />
        </div>
    );
}
