import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Props {
    mockData: { [key: string]: any }[];
    ids: string[];
    selectedRows: string[];
    totalCount: number;
}

const TableSection = ({ mockData, ids, selectedRows, totalCount }: Props) => {
    const router = useRouter();
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'linkText', label: '회의번호', width: 'w-[150px]', className: `text-center` },
        { key: '회의차수', label: '회의차수', width: 'w-[150px]', className: `text-center` },
        { key: '회의기간', label: '회의기간', width: 'w-[560px]', className: `text-center` },
        { key: '회의구분', label: '회의구분', width: 'w-[150px]', className: `text-center` },
        { key: '회의장소', label: '회의장소', width: 'w-[320px]', className: `text-center` },
        { key: '회의종류', label: '회의종류', width: 'w-[150px]', className: `text-center` },
    ];
    const handleModifyMeeting = () => {
        router.push('/stc/committeeMeeting/registerMeetingSchedule/modify');
    };
    const handleRegisterMeeting = () => {
        router.push('/stc/committeeMeeting/registerMeetingSchedule/register');
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex items-center gap-[10px]">
                    <Button width="w-[131px]" fontWeight="bold" variant="default" onClick={handleModifyMeeting}>
                        회의검색 / 수정
                    </Button>
                    <Button width="w-[170px]" fontWeight="bold" variant="default" onClick={handleRegisterMeeting}>
                        <Image src="/assets/icon/stc/PLUSBLUE.svg" alt="PLUSBLUE" width={20} height={20} />
                        표준화 회의 일정등록
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561]">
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
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
