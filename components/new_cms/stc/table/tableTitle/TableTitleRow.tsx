import { cn } from '@/lib/utils';
import { useId } from 'react';
import { TableTitleCellType } from './TableTitleCell';
import TableTitleCell from './TableTitleCell';
interface Props {
    data: TableTitleCellType[];
}

export default function TableTitleRow({ data }: Props) {
    const id = useId();
    const styles = { ctn: `flex items-center` };

    return (
        <div className={cn(styles.ctn)}>
            {data.map((item, idx) => (
                <TableTitleCell key={id + idx} {...item} isBorder={idx === data.length - 1 ? false : true} />
            ))}
        </div>
    );
}
