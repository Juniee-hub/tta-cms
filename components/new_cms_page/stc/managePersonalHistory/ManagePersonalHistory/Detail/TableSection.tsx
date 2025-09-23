import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

interface Props {
    mockData: { [key: string]: any }[];
    onChangeOrgPosition?: (rowId: string | number, next: string) => void;
    onChangeActivityStatus?: (rowId: string | number, next: string) => void;
    onChangeIsRepresentative?: (rowId: string | number, next: string) => void;
    onChangeRecommendationDate?: (rowId: string | number, next: string) => void;
}

const TableSection = ({ mockData, onChangeOrgPosition, onChangeActivityStatus, onChangeIsRepresentative, onChangeRecommendationDate }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[80px]', className: `text-center` },
        { key: '소속위원회', label: '소속위원회', width: 'w-[180px]', className: `text-center whitespace-pre-wrap` },
        { key: 'orgPosition', label: '위원회 직책', width: 'w-[160px]', className: `text-center whitespace-pre-wrap` },
        { key: 'activityStatus', label: '활동상태', width: 'w-[160px]', className: `text-center` },
        { key: 'isRepresentative', label: '대표여부', width: 'w-[160px]', className: `text-center` },
        { key: 'changeDate', label: '변경일', width: 'w-[263px]', className: `text-center` },
        { key: 'recommendationDate', label: '위원회직책', width: 'w-[263px]', className: `text-center` },
        { key: 'reason', label: '사유', width: 'w-full', className: `text-center` },
    ];

    const TITLE = `위원회 활동 정보`;

    return (
        <section className="mt-6 flex flex-col gap-[10px]">
            <p className="text-center text-[18px] font-semibold text-[#131416]">{TITLE}</p>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return (
                            <TitleTopTableRowCell
                                key={data.id + idx}
                                data={{
                                    ...data,
                                    orgPosition: {
                                        ...data.orgPosition,
                                        onChange: (next: string) => onChangeOrgPosition?.(data.id, next),
                                    },
                                    activityStatus: {
                                        ...data.activityStatus,
                                        onChange: (next: string) => onChangeActivityStatus?.(data.id, next),
                                    },
                                    isRepresentative: {
                                        ...data.isRepresentative,
                                        onChange: (next: string) => onChangeIsRepresentative?.(data.id, next),
                                    },
                                    recommendationDate: {
                                        ...data.recommendationDate,
                                        onChange: (next: string) => onChangeRecommendationDate?.(data.id, next),
                                    },
                                }}
                                columns={columns}
                                className="!px-[10px]"
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
