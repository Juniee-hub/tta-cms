import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const router = useRouter();
    const columns = [
        { key: 'rn', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'meetingNo', label: '회의번호', width: 'w-[150px]', className: `text-center` },
        { key: 'meetingChasu', label: '회의차수', width: 'w-[150px]', className: `text-center` },
        { key: 'period', label: '회의기간', width: 'w-[560px]', className: `text-center` },
        { key: 'meetingSection', label: '회의구분', width: 'w-[150px]', className: `text-center` },
        { key: 'meetingPlace', label: '회의장소', width: 'w-[320px]', className: `text-center` },
        { key: 'meetingKind', label: '회의종류', width: 'w-[150px]', className: `text-center` },
    ];
    const handleModifyMeeting = () => {
        router.push('/stc/committeeMeeting/registerMeetingSchedule/modify');
    };
    const handleRegisterMeeting = () => {
        router.push('/stc/committeeMeeting/registerMeetingSchedule/register');
    };

    return (
        <>
            <TableContainer
                variant="titleTop"
                totalCount={totalCount}
                buttons={
                    <>
                        <Button width="w-[131px]" fontWeight="bold" variant="default" onClick={handleModifyMeeting}>
                            회의검색 / 수정
                        </Button>
                        <Button width="w-[170px]" fontWeight="bold" variant="default" onClick={handleRegisterMeeting}>
                            <Image src="/cms/assets/icon/stc/PLUSBLUE.svg" alt="PLUSBLUE" width={20} height={20} unoptimized />
                            표준화 회의 일정등록
                        </Button>
                    </>
                }
                columns={columns.map((column) => {
                    return (
                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                            {column.label}
                        </TitleTopHeadTableCell>
                    );
                })}
                rows={mockData.map((data, idx) => {
                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} redirectUrl={`/stc/committeeMeeting/registerMeetingSchedule/modify?meetingNo=${data.meetingNo}`} />;
                })}
            />
        </>
    );
};

export default TableSection;
