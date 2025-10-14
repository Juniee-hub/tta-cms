import NewCmsIconDownload from '@/components/icon/new_cms/icon-download';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { TDC } from '@/constants/routes';
import { useState } from 'react';
import TermInfoModalContent from './TermInfoModalContent';

const mockData = [
    {
        id: '00',
        state: '제안',
        koTitle: '생성형 AI',
        enTitle: '-',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '자동발굴',
    },
    {
        id: '01',
        state: '심의채택',
        koTitle: '사용중인 개별 디바이스',
        enTitle: '-',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '자동발굴',
    },
    {
        id: '02',
        state: '제안',
        koTitle: '크리덴셜',
        enTitle: 'Credential',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '정보보호/개인정보보호',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '위원회',
    },
    {
        id: '03',
        state: '심의채택',
        koTitle: '폐쇄 루프',
        enTitle: 'Closed Loop',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '통신/전파지원',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '최수한/단국대',
    },
    {
        id: '04',
        state: '제안',
        koTitle: '개방 루프',
        enTitle: 'Open Loop',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '통신/전파지원',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '최수한/단국대',
    },
    {
        id: '05',
        state: '심의채택',
        koTitle: '채널 품질 지표',
        enTitle: 'Channel Quality Indicator',
        abbreviation: 'CQI',
        mainCategory: '제안용어',
        subCategory: '통신/전파지원',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '최수한/단국대',
    },
    {
        id: '06',
        state: '제안',
        koTitle: '프리코딩',
        enTitle: 'Precoding',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '통신/전파지원',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '최수한/단국대',
    },
    {
        id: '07',
        state: '심의채택',
        koTitle: '개발 루프 MMO',
        enTitle: 'Open-loop Multiple Input \n Multiple Output',
        abbreviation: 'Open-loop MIMO',
        mainCategory: '제안용어',
        subCategory: '통신/전파지원',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '최수한/단국대',
    },
    {
        id: '08',
        state: '심의채택',
        koTitle: '생성형 AI',
        enTitle: '-',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '이동통신/IMT',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '',
    },
    {
        id: '09',
        state: '심의채택',
        koTitle: '사용중인 개별 디바이스',
        enTitle: '-',
        abbreviation: '-',
        mainCategory: '제안용어',
        subCategory: '',
        date: 'YYYY-MM-DD',
        acceptDate: 'YYYY-MM-DD',
        committee: '',
    },
];

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    listData?: any;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows, listData = mockData }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[50px]' },
        { key: 'id', label: 'No', width: 'w-[100px]' },
        { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
        { key: 'koTitle', label: '국문 표제어', width: 'flex-[1_0_0]', className: 'text-[#0B50D0] underline cursor-pointer', onClick: () => setIsTermInfoModal(true) },
        { key: 'enTitle', label: '영문 표제어', width: 'flex-[1_0_0]' },
        { key: 'abbreviation', label: '약어', width: 'flex-[1_0_0]' },
        { key: 'mainCategory', label: '대분류', width: 'flex-[1_0_0]' },
        { key: 'subCategory', label: '소분류', width: 'flex-[1_0_0]' },
        { key: 'date', label: '날짜', width: 'flex-[1_0_0]' },
        { key: 'acceptDate', label: '채택일', width: 'flex-[1_0_0]' },
        { key: 'committee', label: '위원', width: 'flex-[1_0_0]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isTermInfoModal, setIsTermInfoModal] = useState(false);
    const allRowIds = mockData.map((data) => data.id);

    const handleSelectAll = () => {
        const allRowIdsString = allRowIds.map((id) => id.toString());

        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
        return;
    };
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconDownload />} width="w-[148px]" fontWeight="bold">
                        전체 다운로드
                    </Button>
                    <Button leftIcon={<NewCmsIconDownload isSelectDownload />} width="w-[148px]" fontWeight="bold">
                        선택 다운로드
                    </Button>
                    <LinkButton leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold" href={TDC.TERM.LIST_FILE_UPLOAD}>
                        엑셀 업로드
                    </LinkButton>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                    </TableHeaderCell>
                                );
                            }
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {listData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            redirectUrl={`${TDC.TERM.LIST}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
            {isTermInfoModal && <TermInfoModalContent isOpen={isTermInfoModal} onClose={() => setIsTermInfoModal(false)} />}
        </section>
    );
};

export default TableSection;
