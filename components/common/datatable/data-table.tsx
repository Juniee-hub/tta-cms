import { DataTable, DataTableColumn } from 'mantine-datatable';
import { useEffect } from 'react';

interface DataTableWrapperProps<T> {
    data: T[];
    columns: DataTableColumn<T>[];
    paginationBool?: boolean;
    totalRecords?: number;
    page?: number;
    pageSize?: number;
    onPageChange?: (page: number) => void;
    noRecordsText?: string;
    div_classname?: string;
    div_style?: React.CSSProperties;
}

const DataTableWrapper = <T extends object>({
    data,
    columns,
    paginationBool = true,
    totalRecords,
    page,
    pageSize,
    onPageChange,
    noRecordsText = '등록된 데이터가 없습니다.',
    div_classname,
    div_style,
}: DataTableWrapperProps<T>) => {
    useEffect(() => {
        if (data?.length === 0 && page && page > 1 && onPageChange) {
            onPageChange(page - 1);
        }
    }, [data, page]);

    return (
        <div className={div_classname} style={div_style}>
            {data?.length > 0 ? (
                <DataTable<T>
                    className="table-hover whitespace-nowrap"
                    withTableBorder
                    withColumnBorders
                    highlightOnHover
                    records={data}
                    columns={columns}
                    minHeight={170}
                    {...(paginationBool && {
                        totalRecords: totalRecords,
                        recordsPerPage: pageSize,
                        page: page,
                        onPageChange: onPageChange,
                        paginationWithEdges: true,
                        paginationActiveBackgroundColor: 'blue',
                    })}
                />
            ) : (
                <div className="overflow-hidden">
                    <div className="bg-[#F6F8FA] p-3 font-semibold flex">
                        {columns.map((col) => (
                            <div key={col.accessor as string} className="flex-1 text-center">
                                {col.title}
                            </div>
                        ))}
                    </div>
                    <div className="p-4 text-center text-gray-500 text-lg">
                        {noRecordsText}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DataTableWrapper;
