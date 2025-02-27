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
    return (
        <div className={div_classname} style={div_style}>
            <DataTable<T>
                className="table-hover whitespace-nowrap"
                withTableBorder
                withColumnBorders
                // striped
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
