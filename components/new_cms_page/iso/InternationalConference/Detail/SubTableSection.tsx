import Image from 'next/image';
import { useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import SubTableRowCell from '../SubTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import MemberSearchModalContent, { MemberSearchModalDataType } from './MemberSearchModalContent';

type ContributionFileRowType = {
    name: string;
    extension: string;
    type: string;
    size: string;
    downloadCount: string;
    download: string;
    delete: string;
};

type ContributionRegistrantRowType = {
    id: string;
    user_id: string;
    name: string;
    phone: string;
    email: string;
    affiliation: string;
    position: string;
    search: string;
    delete: string;
};

interface Props {
    type: 'contributionFile' | 'contributionRegistrant' | 'agenda' | 'outcome';
    title: string;
    data?: any[]; // API에서 가져온 데이터
    totalCount?: number; // 총 개수
}

const SubTableSection = ({ type, title, data, totalCount }: Props) => {
    const contributionFileColumns = [
        { key: 'name', label: '파일명', width: 'flex-[1_0_0]' },
        { key: 'extension', label: '확장자', width: 'flex-[1_0_0]' },
        { key: 'type', label: '타입', width: 'flex-[1_0_0]' },
        { key: 'size', label: '용량', width: 'flex-[1_0_0]' },
        { key: 'downloadCount', label: '다운로드 수', width: 'flex-[1_0_0]' },
        { key: 'download', label: '다운로드', width: 'flex-[1_0_0]' },
        { key: 'delete', label: '삭제', width: 'w-[86px]' },
    ];

    const contributionRegistrantColumns = [
        { key: 'id', label: 'No', width: 'flex-[1_0_0]' },
        { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
        { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
        { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
        { key: 'email', label: '대표 이메일', width: 'flex-[1_0_0]' },
        { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
        { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
        { key: 'search', label: '회원찾기', width: 'w-[120px]' },
        { key: 'delete', label: '삭제', width: 'w-[86px]' },
    ];

    const columns = {
        contributionFile: contributionFileColumns,
        agenda: contributionFileColumns,
        contributionRegistrant: contributionRegistrantColumns,
        outcome: contributionFileColumns,
    };

    const contributionFileRowData = [
        {
            name: '파일명',
            extension: '확장자명',
            type: '타입명',
            size: '-',
            downloadCount: '-',
            download: '-',
            delete: '삭제',
        },
    ];

    const contributionRegistrantRowData = [
        {
            id: '1',
            user_id: '아이디명',
            name: '위원명',
            phone: '연락처',
            email: '대표 이메일',
            affiliation: '소속명',
            position: '직위명',
            search: '찾기',
            delete: '삭제',
        },
    ];

    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [currentRowIndex, setCurrentRowIndex] = useState(0);
    const isFileType = type !== 'contributionRegistrant';
    const [rows, setRows] = useState<ContributionFileRowType[] | ContributionRegistrantRowType[]>(
        isFileType ? contributionFileRowData : contributionRegistrantRowData
    );
    const actions = {
        add: () => {
            setRows((prev) => {
                if (isFileType) {
                    return [...(prev as ContributionFileRowType[]), ...contributionFileRowData];
                }
                // TODO: 첨부파일 등록은 다운로드 수, 다운로드 등 파일 등록만으로는 찾기 어려운 데이터 추후 서버에서 조율 후 추가 필요
                return [...(prev as ContributionRegistrantRowType[]), ...contributionRegistrantRowData];
            });
        },
        delete: (id: number) => {
            setRows((prev) => {
                if (isFileType) {
                    return (prev as ContributionFileRowType[]).filter((_, index) => index !== id);
                }
                return (prev as ContributionRegistrantRowType[]).filter((_, index) => index !== id);
            });
        },
    };

    const handleSearchModalOpen = (id: number) => {
        setIsSearchModalOpen(true);
        setCurrentRowIndex(id);
    };

    const getRows = (row: MemberSearchModalDataType) => {
        setRows((prev) =>
            prev.map((item, index) =>
                index === currentRowIndex ? { ...item, user_id: row.userId, name: row.committeeName, phone: row.phone, email: row.email, affiliation: row.affiliation, position: row.position } : item
            )
        );
    };

    const TitleSection = () => {
        if (isFileType) {
            return (
                <section className="flex w-full flex-col">
                    <SubTitle>{title}</SubTitle>
                    <div className="flex w-full items-center justify-between gap-[10px]">
                        <li className="text-[15px] text-[#58616A]">
                            {type === 'outcome' && totalCount !== undefined 
                                ? `총 ${totalCount}개의 회의 결과가 있습니다.` 
                                : '첨부파일은 최대 5개, 100MB이하만 등록 가능합니다.'}
                        </li>
                        {type !== 'outcome' && (
                            <div className="flex items-center gap-[10px]">
                                <Button width="w-[140px]" fontWeight="bold">
                                    ZIP파일 다운로드
                                </Button>
                                <Button width="w-[113px]" fontWeight="bold" variant="navy">
                                    첨부파일 등록
                                </Button>
                            </div>
                        )}
                    </div>
                </section>
            );
        }

        if (type === 'contributionRegistrant') {
            return (
                <section className="mt-[20px] flex w-full items-center justify-between">
                    <SubTitle>{title}</SubTitle>
                    <Button width="w-[113px]" fontWeight="bold" variant="navy" onClick={actions.add}>
                        기고자 추가
                    </Button>
                </section>
            );
        }
    };

    return (
        <>
            <TitleSection />
            <section className="mt-[10px] flex flex-col gap-[15px] self-stretch">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns[type].map((column) => {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        {column.label}
                                    </TableHeaderCell>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {(type === 'outcome' || type === 'agenda') && data ? (
                            data.length === 0 ? (
                                <tr>
                                    <td colSpan={columns[type].length} className="h-40 text-center text-gray-500">
                                        검색 결과가 없습니다.
                                    </td>
                                </tr>
                            ) : (
                                data.map((item, index) => {
                                    const row = {
                                        name: item.title || item.originalName || item.fileName || '-',
                                        extension: item.ext || (item.fileInfo?.fileName || item.originalName || '').split('.').pop() || '-',
                                        type: item.contentType || '-',
                                        size: item.fileSize ? `${(item.fileSize / 1024).toFixed(2)} KB` : '-',
                                        downloadCount: String(item.downCnt || '-'),
                                        download: item.fileInfo?.fileName || item.originalName || '-',
                                        delete: '-',
                                    };
                                    return <SubTableRowCell key={index} row={row} onClick={() => {}} onDelete={() => {}} />;
                                })
                            )
                        ) : (
                            rows.map((row, index) => {
                                return <SubTableRowCell key={index} row={row} onClick={() => row.search && handleSearchModalOpen(index)} onDelete={() => actions.delete(index)} />;
                            })
                        )}
                    </tbody>
                    <MemberSearchModalContent isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} setRows={getRows} />
                </table>
            </section>
            {type === 'outcome' && (
                <div className="mt-[10px] flex size-[140px] items-center justify-center overflow-hidden rounded-lg bg-[#F6F9FA]">
                    {/* TODO: 파일 미리보기 추가 필요 */}
                    <Image src="/assets/newIcon/preview.svg" alt="file" width={50} height={50} />
                </div>
            )}
        </>
    );
};

export default SubTableSection;
