import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';
import { useState } from 'react';

interface Props {
    totalCount: number;
}

const baseMockData = {
    id: '0',
    category: 'WG',
    abbreviation: 'W',
    nameKo: 'WG 국문명',
    nameEn: 'WG 영문명',
    convener: '이름(컨비너명)',
    registeredAt: 'YYYY-MM-DD HH:MM:SS',
    state: '사용함',
    order: '',
};

const mocAbbreviationData = ['WG1', 'WG2', 'WG3', 'WG1', 'WG2', 'WG3', 'WG1', 'WG2', 'WG3', 'WG1'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    abbreviation: mocAbbreviationData[i],
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[120px]' },
    { key: 'category', label: 'WG 구분', width: 'w-[146px]' },
    { key: 'abbreviation', label: 'WG 약어', width: 'w-[146px]' },
    { key: 'nameKo', label: 'WG 국문', width: 'flex-[1_0_0]' },
    { key: 'nameEn', label: 'WG 영문', width: 'flex-[1_0_0]' },
    { key: 'convener', label: '컨비너이름', width: 'flex-[1_0_0]' },
    { key: 'registeredAt', label: '등록일', width: 'w-[250px]' },
    { key: 'state', label: '상태', width: 'w-[130px]' },
    { key: 'order', label: '순서', width: 'w-[120px]' },
];

const WGSettingSection = ({ totalCount }: Props) => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageTotalCount = 30;
    const renderCount = 10;

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISO.SPECIALIZED_COMMITTEE_CREATE_WG}/${data.id}`} />
                    ))}
                </tbody>
            </table>

            <section className="mt-[34px] flex justify-between self-stretch">
                <LinkButton width="w-[120px]" href={ISO.SPECIALIZED_COMMITTEE} fontWeight="bold">
                    목록
                </LinkButton>
                <Pagination totalPage={pageTotalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <LinkButton width="w-[120px]" href={`${ISO.SPECIALIZED_COMMITTEE_CREATE_WG}`} variant="navy" leftIcon={<PlusIcon className="size-5" />} fontWeight="bold">
                    신규 등록
                </LinkButton>
            </section>
        </section>
    );
};

export default WGSettingSection;
