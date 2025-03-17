import { FC } from 'react';
import { format } from 'date-fns';
// import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext } from './carousel';
import Link from 'next/link';
import { ExternalLinkIcon } from 'lucide-react';

interface TableColumn {
    key: string;
    header: string;
    type?: string;
    delimiter?: string;
    align?: string;
}

interface ResponsiveTableProps {
    columns: TableColumn[];
    data: any[];
    horizontalClassName?: string;
    verticalClassName?: string;
    thStyle?: React.CSSProperties;
    tdStyle?: React.CSSProperties;
}

export const ResponsiveTable: FC<ResponsiveTableProps> = ({ columns, data, horizontalClassName, verticalClassName, thStyle, tdStyle }) => {
    const convertToType = (column: TableColumn, value: string, index: number) => {
        if (column.type === 'date') {
            return format(value, 'yyyy-MM-dd');
        }
        if (column.type === 'link') {
            if (column.delimiter === value) {
                return value;
            } else {
                return (
                    <Link href={value} target="_blank" className="flex gap-2 lg:items-center lg:justify-center">
                        <ExternalLinkIcon className="h-8 w-8" />
                    </Link>
                );
            }
        }
        if (column.type === 'index') {
            return index + 1;
        }
        return value;
    };

    return (
        <>
            <div className="min-x my-padding/6 hidden w-full lg:block">
                <table className={`w-full ${horizontalClassName} !border-b !border-t  border-[#DDE7EE]`}>
                    <thead>
                        <tr className="">
                            {columns.map((column) => (
                                <th key={column.key} className={`!p-0`} style={thStyle}>
                                    <div className="h-full w-full !bg-[#F0F4F8] px-[1rem] py-[1.25rem] text-[#171A1C]">{column.header}</div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex} className="!border-t border-[#DDE7EE]">
                                {columns.map((column, _columnIndex) => (
                                    <td key={`${rowIndex}-${_columnIndex}`} className={`px-4 py-2 ${column.align ? `text-${column.align}` : ''} border-r last:border-r-0`} style={tdStyle}>
                                        {convertToType(column, row[column.key], rowIndex)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};
