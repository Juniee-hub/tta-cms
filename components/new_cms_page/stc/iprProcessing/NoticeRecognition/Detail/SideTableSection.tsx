'use client';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

export default function SideTableSection() {
    const TITLE = `해당 지식 재산권 : 총 (  )건`;
    const TableTop = () => {
        const columns = [
            { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
            { key: '출원번호', label: '출원번호', width: 'w-[227px]', className: `text-center` },
            { key: '등록번호', label: '등록번호', width: 'w-[227px]', className: `text-center` },
            { key: '지식재산권의 명칭', label: '지식재산권의 명칭', width: 'w-[826px]', className: `text-left` },
            { key: '출원국', label: '출원국', width: 'w-[200px]', className: `text-center` },
        ];
        const mockData = [
            {
                출원번호: '00-0000-0000000',
                등록번호: `-`,
                '지식재산권의 명칭': '코딩 유닛 기반 HEVCH/H.265 영상에서의 관심 영역 암호화 방법 및 장치',
                출원국: `대한민국`,
            },
            {
                출원번호: '00-0000-0000000',
                등록번호: `-`,
                '지식재산권의 명칭': '효율적인 동영상 암호화 방법 및 장치',
                출원국: `대한민국`,
            },
        ];

        const mockDataWithId = mockData.map((item, idx) => ({
            ...item,
            id: 0 + 1 + idx,
        }));

        return (
            <table className="w-full table-fixed">
                <thead className="h-12 ">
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
        );
    };

    return (
        <div>
            <SectionTitle isSub={true}>{TITLE}</SectionTitle>
            <TableTop />
        </div>
    );
}
