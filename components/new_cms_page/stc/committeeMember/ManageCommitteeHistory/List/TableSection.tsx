import { useRouter } from 'next/navigation';
import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number
    data: any[]
    onDelete?: (commitCode: string, korName?: string) => void
}

const TableSection = ({ totalCount, data, onDelete }: Props) => {
    const router = useRouter();
    const columns = [
        { key: 'rn', label: 'No', width: 'w-[120px]', className: `text-center` },
        { key: 'commitCode', label: '위원회 코드', width: 'w-[250px]', className: `text-center` },
        { key: 'korName', label: '위원회명(국문)', width: 'w-[505px]', className: `text-center` },
        { key: 'engName', label: '위원회명(영문)', width: 'w-[505px]', className: `text-center` },
        { key: 'damdangCode1', label: '담당자명', width: 'w-[200px]', className: `text-center` },
        { key: 'action', label: '관리', width: 'w-[150px]', className: `text-center` },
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
                    return (
                        <TitleTopTableRowCell
                            key={data.id + idx}
                            data={data}
                            columns={columns}
                            onClick={data?.onClick}
                        >
                            {onDelete && (
                                <div className="flex items-center justify-center gap-2">
                                    <Button
                                        width="w-[66px]"
                                        fontWeight="bold"
                                        variant="red"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete(data.commitCode || data.commit_code || '', data.korName || data.kor_name);
                                        }}
                                    >
                                        삭제
                                    </Button>
                                </div>
                            )}
                        </TitleTopTableRowCell>
                    );
                })}
            />
        </>
    );
};

export default TableSection;
