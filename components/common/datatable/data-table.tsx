import { Pagination } from '@mantine/core';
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
    idAccessor?: keyof T | string;
}

const DataTableWrapper = <T extends object>({
    data,
    columns,
    paginationBool = true,
    totalRecords = 0,
    page = 1,
    pageSize = 10,
    onPageChange = () => {},
    noRecordsText = '등록된 데이터가 없습니다.',
    div_classname,
    div_style,
    idAccessor,
}: DataTableWrapperProps<T>) => {
    useEffect(() => {
        if (data?.length === 0 && page && page > 1 && onPageChange) {
            onPageChange(page - 1);
        }
    }, [data, page]);

    return (
        <div className={div_classname} style={div_style}>
            {data?.length > 0 ? (
                <>
                    <DataTable<T>
                        className="table-hover whitespace-nowrap"
                        withTableBorder
                        withColumnBorders
                        highlightOnHover
                        records={data}
                        columns={columns}
                        minHeight={170}
                        idAccessor={idAccessor}
                    />
                    {paginationBool && (
                        <div className="flex justify-center mt-4">
                            <Pagination
                                total={Math.max(1, Math.ceil(totalRecords / pageSize))} // 최소 1페이지 유지
                                value={page}
                                onChange={onPageChange}
                                siblings={4}
                                boundaries={0}
                                withEdges={true}
                                radius="sm"
                                size="sm"
                                classNames={{
                                    root: 'flex justify-center',
                                    control: 'min-w-[2rem] h-8 px-2 border border-gray-300 rounded-md mx-1 flex items-center justify-center text-sm hover:bg-blue-100 hover:text-blue-600 transition-all duration-150 data-[active=true]:!bg-blue-500 data-[active=true]:!text-white data-[active=true]:!border-blue-500',
                                    dots: 'mx-1',
                                }}
                            />
                        </div>
                    )}
                </>
            ) : (
                <div className="overflow-hidden">
                    <div className="bg-[#F6F8FA] p-3 font-semibold flex">
                        {columns.map((col) => (
                            <div key={col.accessor as string} className="flex-1 text-center">
                                {col.title}
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-4 text-center text-gray-500 text-lg">
                        {noRecordsText}
                    </div>
                    {paginationBool && (
                        <div className="flex justify-center mt-4">
                            <Pagination
                                total={Math.max(1, Math.ceil(totalRecords / pageSize))} // 최소 1페이지 유지
                                value={page}
                                onChange={onPageChange}
                                siblings={4}
                                boundaries={0}
                                withEdges={true}
                                radius="sm"
                                size="sm"
                                classNames={{
                                    root: 'flex justify-center',
                                    control: 'min-w-[2rem] h-8 px-2 border border-gray-300 rounded-md mx-1 flex items-center justify-center text-sm hover:bg-blue-100 hover:text-blue-600 transition-all duration-150 data-[active=true]:!bg-blue-500 data-[active=true]:!text-white data-[active=true]:!border-blue-500',
                                    dots: 'mx-1',
                                }}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DataTableWrapper;
