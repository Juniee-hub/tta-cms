import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import SubTableRowCell from '../SubTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import MemberSearchModalContent, { MemberSearchModalDataType } from './MemberSearchModalContent';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';
import { useToast } from '@/hooks/use-toast';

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
    groupId?: string; // 파일 그룹 ID
    fileId?: string; // 파일 ID (조회용)
    onFileUpload?: (fileId: string, fileName: string) => void; // 파일 업로드 콜백
}

const SubTableSection = ({ type, title, data, totalCount, groupId = '1', fileId, onFileUpload }: Props) => {
    const { getFileList, uploadFile } = useIsoCmsCommonApi();
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploadedFiles, setUploadedFiles] = useState<FileInfo[]>([]);
    const [isUploading, setIsUploading] = useState(false);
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

    // 파일 목록 조회
    useEffect(() => {
        const fetchFiles = async () => {
            // fileId가 'create'이거나 숫자가 아닌 경우 조회하지 않음
            if ((type === 'contributionFile' || type === 'agenda') && fileId && fileId !== 'create' && !isNaN(Number(fileId))) {
                try {
                    const result = await getFileList({
                        groupId,
                        fileId,
                    });
                    if (result.files) {
                        setUploadedFiles(result.files);
                    }
                } catch (error) {
                    console.error('파일 목록 조회 실패:', error);
                }
            }
        };
        fetchFiles();
    }, [type, fileId, groupId]);

    // 파일 업로드 핸들러
    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        setIsUploading(true);
        try {
            for (const file of Array.from(files)) {
                // 파일 크기 체크 (100MB)
                if (file.size > 100 * 1024 * 1024) {
                    toast({
                        title: '오류',
                        description: `${file.name}은(는) 100MB를 초과합니다.`,
                        variant: 'destructive',
                    });
                    continue;
                }

                // 파일 업로드
                const result = await uploadFile(file, {
                    groupId,
                    siteCodeId: '10',
                    entity: 'COMMON',
                    type: 'ATTA',
                });

                toast({
                    title: '성공',
                    description: `${file.name}이(가) 업로드되었습니다.`,
                });

                // 콜백 호출
                if (onFileUpload && result.fileId && result.fileName) {
                    onFileUpload(result.fileId, result.fileName);
                }

                // 파일 목록 새로고침 (fileId가 'create'이거나 숫자가 아닌 경우 조회하지 않음)
                // 업로드된 파일의 groupId를 사용하여 파일 목록 조회
                if (result.groupId) {
                    try {
                        const updatedResult = await getFileList({
                            groupId: String(result.groupId),
                            fileId: String(result.fileId)
                        });
                        if (updatedResult.files) {
                            setUploadedFiles(updatedResult.files);
                        }
                    } catch (error) {
                        console.error('파일 목록 새로고침 실패:', error);
                    }
                } else if (fileId && fileId !== 'create' && !isNaN(Number(fileId))) {
                    // 기존 fileId가 유효한 숫자인 경우에만 조회
                    try {
                        const updatedResult = await getFileList({ groupId, fileId });
                        if (updatedResult.files) {
                            setUploadedFiles(updatedResult.files);
                        }
                    } catch (error) {
                        console.error('파일 목록 새로고침 실패:', error);
                    }
                }
            }
        } catch (error) {
            console.error('파일 업로드 실패:', error);
            toast({
                title: '오류',
                description: '파일 업로드 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsUploading(false);
            // input 초기화
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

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
        uploadFile: () => {
            fileInputRef.current?.click();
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
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    onChange={handleFileUpload}
                                    style={{ display: 'none' }}
                                    accept="*/*"
                                />
                                <Button width="w-[140px]" fontWeight="bold">
                                    ZIP파일 다운로드
                                </Button>
                                <Button
                                    width="w-[113px]"
                                    fontWeight="bold"
                                    variant="navy"
                                    onClick={actions.uploadFile}
                                    disabled={isUploading}
                                >
                                    {isUploading ? '업로드 중...' : '첨부파일 등록'}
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
                                    return <SubTableRowCell key={index} row={row} onClick={() => { }} onDelete={() => { }} />;
                                })
                            )
                        ) : type === 'contributionFile' && uploadedFiles.length > 0 ? (
                            uploadedFiles.map((file, index) => {
                                const row = {
                                    name: file.fileName || '-',
                                    extension: file.fileExtension || '-',
                                    type: '-',
                                    size: file.fileSize ? `${(file.fileSize / 1024).toFixed(2)} KB` : '-',
                                    downloadCount: '-',
                                    download: '-',
                                    delete: '삭제',
                                };
                                return <SubTableRowCell key={index} row={row} onClick={() => { }} onDelete={() => actions.delete(index)} />;
                            })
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
