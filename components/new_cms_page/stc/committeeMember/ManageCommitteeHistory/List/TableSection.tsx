import { useRouter } from 'next/navigation';
import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    totalCount: number
    data: any[]
}

const TableSection = ({ totalCount, data }: Props) => {
    const router = useRouter();
    const columns = [
        { key: 'rn', label: 'No', width: 'w-[120px]', className: `text-center` },
        { key: 'commitCode', label: '위원회 코드', width: 'w-[250px]', className: `text-center` },
        { key: 'korName', label: '위원회명(국문)', width: 'w-[505px]', className: `text-center` },
        { key: 'engName', label: '위원회명(영문)', width: 'w-[505px]', className: `text-center` },
        { key: 'damdangCode1', label: '담당자명', width: 'w-[200px]', className: `text-center` },
    ];

    function onMoveDetail() {
        router.push('/stc/committeeMember/manageCommitteeHistory/detail');
    }

    return (
        <>
            <TableContainer
                variant="titleTop"
                totalCount={totalCount}
                buttons={<></>}
                columns={columns.map((column) => {
                    return (
                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                            {column.label}
                        </TitleTopHeadTableCell>
                    );
                })}
                rows={data.map((data, idx) => {
                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} onClick={data?.onClick} />;
                })}
            />
        </>
    );
};

export default TableSection;
