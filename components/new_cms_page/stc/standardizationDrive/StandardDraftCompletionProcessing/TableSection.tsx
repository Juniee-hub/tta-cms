import { useRouter } from 'next/navigation';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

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
        { key: 'checkbox', label: '', width: 'w-[50px]', className: `text-center` },
        { key: 'rn', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'taskNo', label: '과제번호', width: 'w-full', className: `text-center` },
        { key: 'choanName', label: '초안명', width: 'w-[400px]', className: `text-center` },
        { key: 'commitCodeSub', label: '관련 표준화위원회', width: 'w-full', className: `text-center` },
        { key: 'proposeMan', label: '주에디터', width: 'w-full', className: `text-center` },
        { key: 'dealingName', label: '처리단계', width: 'w-full', className: `text-center` },
    ];
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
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
                                    ></TitleTopHeadTableCell>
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
                                redirectUrl={`/apps/STC/standardizationDrive/standardDraftCompletionProcessing/detail?choanNo=${data.choanNo}`}
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
