import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';
import { useState } from 'react';
import { useWGListQuery } from '../../api';

interface Props {
    committeeId: string;
    isCreate?: boolean;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[120px]' },
    { key: 'wgType', label: 'WG 구분', width: 'w-[146px]' },
    { key: 'wgName', label: 'WG 약어', width: 'w-[146px]' },
    { key: 'wgNameKor', label: 'WG 국문', width: 'flex-[1_0_0]' },
    { key: 'wgNameEng', label: 'WG 영문', width: 'flex-[1_0_0]' },
    { key: 'userName', label: '컨비너이름', width: 'flex-[1_0_0]' },
    { key: 'regDate', label: '등록일', width: 'w-[250px]' },
    { key: 'status', label: '상태', width: 'w-[130px]' },
];

const WGSettingSection = ({ committeeId, isCreate }: Props) => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    // WG 목록 조회 (생성 모드가 아닐 때만)
    const { data: wgData, isLoading } = useWGListQuery(
        {
            no: committeeId,
            status: 'Y', // Y:ON, N:OFF, null:전체
            page: currentPage - 1,
            size: pageSize,
            sort: 'regDate,desc',
        },
        !isCreate && !!committeeId
    );

    const onPageChange = (page: number) => {
        setCurrentPage(page);
    };

    // 상태 텍스트 변환
    const getStatusText = (status: string) => {
        return status === 'Y' ? '사용함' : '사용안함';
    };

    // WG 구분 텍스트 변환 (필요시)
    const getWGTypeText = (wgType: string) => {
        const typeMap: Record<string, string> = {
            'A': 'WG',
            'B': 'AG',
            'C': 'SG',
        };
        return typeMap[wgType] || wgType;
    };

    // 테이블 데이터 변환
    const tableData = (wgData?.content || []).map((item) => ({
        ...item,
        status: getStatusText(item.status),
        wgType: getWGTypeText(item.wgType),
    }));

    if (isCreate) {
        return (
            <div className="mt-6 text-center text-gray-500">
                전문위원회를 먼저 생성한 후 WG를 설정할 수 있습니다.
            </div>
        );
    }

    if (isLoading) {
        return <div className="mt-6 text-center">로딩 중...</div>;
    }

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{wgData?.totalElements || 0}</span>개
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
                    {tableData.length > 0 ? (
                        tableData.map((data) => (
                            <TableRowCell 
                                key={data.no} 
                                data={data} 
                                columns={columns} 
                                redirectUrl={`${ISO.SPECIALIZED_COMMITTEE_CREATE_WG}/${data.no}`} 
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="h-32 text-center text-gray-500">
                                등록된 WG가 없습니다.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            <section className="mt-[34px] flex justify-between self-stretch">
                <LinkButton width="w-[120px]" href={ISO.SPECIALIZED_COMMITTEE} fontWeight="bold">
                    목록
                </LinkButton>
                <Pagination 
                    totalPage={wgData?.totalPages || 0} 
                    currentPage={currentPage} 
                    onPageChange={onPageChange} 
                    renderCount={pageSize} 
                />
                <LinkButton 
                    width="w-[120px]" 
                    href={`${ISO.SPECIALIZED_COMMITTEE_CREATE_WG}/create?committeeId=${committeeId}`} 
                    variant="navy" 
                    leftIcon={<PlusIcon className="size-5" />} 
                    fontWeight="bold"
                >
                    신규 등록
                </LinkButton>
            </section>
        </section>
    );
};

export default WGSettingSection;
