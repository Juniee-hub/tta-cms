interface TableRowDataType {
    id: string | number;
    category?: string;
    organization?: string;
    title?: string;
    status?: string;
    registerDate?: string;
    publishDate?: string;
}

interface ColumnType {
    key: string;
    label: string;
    width: string;
}
interface Props {
    data: TableRowDataType;
    isSelected?: boolean;
    onSelect?: (id: string | number) => void;
    columns: ColumnType[];
}

const TableRow = ({ data, isSelected, onSelect, columns }: Props) => {
    const widthStyles = {
        auto: 'flex-[1_0_0] justify-start',
        sm: 'w-[60px] justify-center',
        md: 'w-[180px] justify-center',
    };

    return (
        <tr className="flex">
            {columns.map((column) => (
                <td key={column.key} className={`${widthStyles[column.width]} flex h-12 items-center border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0`}>
                    {column.key === 'checkbox' ? (
                        <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => {
                                e.stopPropagation();
                                onSelect?.(data.id);
                            }}
                        />
                    ) : (
                        data[column.key]
                    )}
                </td>
            ))}
        </tr>
    );
};

export default TableRow;
