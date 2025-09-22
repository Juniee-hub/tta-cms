import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

const TableSection = () => {
    const totalCount = 0;
    const columns = [
        { key: 'No', label: 'No', width: 'w-[120px]', className: `text-center` },
        { key: '위원회 코드', label: '위원회 코드', width: 'w-[250px]', className: `text-center` },
        { key: 'linkText', label: '위원회명(국문)', width: 'w-[505px]', className: `text-center` },
        { key: '위원회명(영문)', label: '위원회명(영문)', width: 'w-[505px]', className: `text-center` },
        { key: '담당자명', label: '담당자명', width: 'w-[200px]', className: `text-center` },
    ];

    const mockData = [
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
        {
            No: `0000-0000`,
            '위원회 코드': 'AAAAAAA',
            linkText: { link: `/stc/committeeMember/manageCommitteeHistory/detail`, data: `정보통신용어표준화위원회` },
            '위원회명(영문)': `ICT Tems Standardzation Committee`,
            담당자명: `홍길동`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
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
                    {mockDataWithId.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
