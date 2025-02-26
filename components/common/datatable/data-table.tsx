import { DataTable, DataTableColumn } from 'mantine-datatable';

interface DataTableWrapperProps<T> {
    data: T[];
    columns: DataTableColumn<T>[];
    paginationBool?: boolean;
    totalRecords?: number;
    page?: number;
    pageSize?: number;
    onPageChange?: (page: number) => void;
    noRecordsText?: string;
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
}: DataTableWrapperProps<T>) => {
    return (
        <div className="datatables">
            <DataTable<T>
                className="table-hover whitespace-nowrap"
                withTableBorder
                withColumnBorders
                striped
                highlightOnHover
                records={data}
                columns={columns}
                minHeight={250}
                {...(paginationBool && {
                    totalRecords: totalRecords,
                    recordsPerPage: pageSize,
                    page: page,
                    onPageChange: onPageChange,
                    noRecordsText: noRecordsText,
                    paginationWithEdges: true,
                    paginationActiveBackgroundColor: 'blue',
                })}
            />
        </div>
    );
};

export default DataTableWrapper;
