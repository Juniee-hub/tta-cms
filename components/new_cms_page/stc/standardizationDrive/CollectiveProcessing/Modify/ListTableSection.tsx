import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

interface Props {
    mockData: { [key: string]: any }[];
    ids: string[];
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    handleSelectAll: (id: string[]) => void;
    handleUnSelectAll: () => void;
    totalCount: number;
}

const ListTableSection = ({ mockData, ids, selectedRows, handleRowSelect, handleSelectAll, handleUnSelectAll, totalCount }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[50px]', className: `text-center` },
        { key: 'id', label: 'No.', width: 'w-[120px]', className: `text-center` },
        { key: 'num', label: '제안번호', width: 'w-full', className: `text-center` },
        { key: 'opinionButton', label: '의견서', width: 'w-full', className: `text-center` },
        { key: 'standardName', label: '제안표준명', width: 'w-full', className: `text-center` },
        { key: 'org', label: '관련 표준화위원회', width: 'w-full', className: `text-center` },
        { key: 'contacter', label: '연락책임자', width: 'w-full', className: `text-center` },
        { key: 'status', label: '처리단계', width: 'w-full', className: `text-center` },
        { key: 'register', label: '의견서등록', width: 'w-full', className: `text-center` },
    ];

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TitleTopHeadTableCell
                                        key={column.key}
                                        checkBox={{ ids: ids, selectedRows: selectedRows, handleSelectAll: handleSelectAll, handleUnSelectAll: handleUnSelectAll }}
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
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                columns={columns}
                                className="!h-[48px] max-h-[48px]  !py-[6px]"
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default ListTableSection;
