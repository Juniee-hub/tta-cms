import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import SubTableRowCell from '../SubTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import MemberSearchModalContent, { MemberSearchModalDataType } from './MemberSearchModalContent';
import { useIsoCmsCommonApi } from '@/components/new_cms_page/iso/common/api';

interface FileRow {
    id: string;
    name: string;
    extension: string;
    type: string;
    size: string;
    downloadCount: string;
    download: string;
    delete: string;
    fileId?: string;
    groupId?: string;
}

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
    data?: any;
    onFileUpload?: (fileInfo: { fileId: string; groupId?: string; fileName?: string }) => void;
    onDelete?: () => void;
}

const MAX_FILE_COUNT = 5;

const formatFileSize = (size?: number): string => {
    if (!size || Number.isNaN(size)) return '-';
    if (size < 1024) return `${size}B`;
    const kb = size / 1024;
    if (kb < 1024) return `${kb.toFixed(1)}KB`;
    const mb = kb / 1024;
    if (mb < 1024) return `${mb.toFixed(1)}MB`;
    const gb = mb / 1024;
    return `${gb.toFixed(1)}GB`;
};

const normalizeFileRows = (raw: any): FileRow[] => {
    if (!raw) return [];
    const items = Array.isArray(raw) ? raw : [raw];
    return items
        .filter(Boolean)
        .map((item: any, index: number) => {
            const originalName = item.originalName || item.fileName || item.name || '-';
            const extension = item.ext || originalName.split('.').pop() || '';
            const size = Number(item.fileSize ?? item.size);
            return {
                id: String(item.fileId ?? item.id ?? index),
                name: originalName,
                extension: extension ? extension.toUpperCase() : '-',
                type: item.contentType || item.type || '-',
                size: formatFileSize(size),
                downloadCount: item.downCnt != null ? String(item.downCnt) : '-',
                download: '다운로드',
                delete: '삭제',
                fileId: item.fileId ? String(item.fileId) : undefined,
                groupId: item.groupId ? String(item.groupId) : undefined,
            };
        });
};

const normalizeRegistrantRows = (raw: any): ContributionRegistrantRowType[] => {
    if (!raw) return [];
    const items = Array.isArray(raw) ? raw : [raw];
    return items.map((item: any, index: number) => ({
        id: String(item.id ?? item.no ?? index + 1),
        user_id: item.userId ?? item.memberId ?? '-',
        name: item.name ?? item.memberName ?? '-',
        phone: item.phone ?? '-',
        email: item.email ?? '-',
        affiliation: item.affiliation ?? '-',
        position: item.position ?? '-',
        search: '찾기',
        delete: '삭제',
    }));
};

const SubTableSection = ({ type, title, data, onFileUpload, onDelete }: Props) => {
    const { uploadFile, downloadFile } = useIsoCmsCommonApi();

    const contributionFileColumns = useMemo(
        () => [
            { key: 'name', label: '파일명', width: 'flex-[1_0_0]' },
            { key: 'extension', label: '확장자', width: 'flex-[1_0_0]' },
            { key: 'type', label: '타입', width: 'flex-[1_0_0]' },
            { key: 'size', label: '용량', width: 'flex-[1_0_0]' },
            { key: 'downloadCount', label: '다운로드 수', width: 'flex-[1_0_0]' },
            { key: 'download', label: '다운로드', width: 'flex-[1_0_0]' },
            { key: 'delete', label: '삭제', width: 'w-[86px]' },
        ],
        []
    );

    const contributionRegistrantColumns = useMemo(
        () => [
            { key: 'id', label: 'No', width: 'flex-[1_0_0]' },
            { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
            { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
            { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
            { key: 'email', label: '대표 이메일', width: 'flex-[1_0_0]' },
            { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
            { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
            { key: 'search', label: '회원찾기', width: 'w-[120px]' },
            { key: 'delete', label: '삭제', width: 'w-[86px]' },
        ],
        []
    );

    const columnsMap = useMemo(
        () => ({
            contributionFile: contributionFileColumns,
            agenda: contributionFileColumns,
            contributionRegistrant: contributionRegistrantColumns,
            outcome: contributionFileColumns,
        }),
        [contributionFileColumns, contributionRegistrantColumns]
    );

    const isFileType = type !== 'contributionRegistrant';

    const [fileRows, setFileRows] = useState<FileRow[]>(() => (isFileType ? normalizeFileRows(data) : []));
    const [registrantRows, setRegistrantRows] = useState<ContributionRegistrantRowType[]>(
        () => (!isFileType ? normalizeRegistrantRows(data) : [])
    );
    const [currentGroupId, setCurrentGroupId] = useState<string | undefined>(() => fileRows[0]?.groupId);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [currentRowIndex, setCurrentRowIndex] = useState(0);

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (isFileType) {
            // outcome 타입은 부모 컴포넌트의 data prop을 사용하므로 항상 data prop으로 업데이트
            if (type === 'outcome') {
                const normalized = normalizeFileRows(data);
                setFileRows(normalized);
                setCurrentGroupId(normalized[0]?.groupId);
            }
            // agenda 타입의 경우, 파일 업로드 후 즉시 화면에 표시되도록 하기 위해
            // data prop이 비어있고 fileRows에 파일이 있으면 초기화하지 않음
            else if (type === 'agenda' && (!data || (Array.isArray(data) && data.length === 0)) && fileRows.length > 0) {
                return; // 업로드된 파일이 있으면 data prop 초기화 무시
            } else {
                const normalized = normalizeFileRows(data);
                setFileRows(normalized);
                setCurrentGroupId(normalized[0]?.groupId);
            }
        } else {
            const normalized = normalizeRegistrantRows(data);
            setRegistrantRows(normalized.length > 0 ? normalized : []);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, isFileType, type]);

    const handleOpenFileDialog = () => {
        console.log('📂 [handleOpenFileDialog] 호출됨', {
            fileRowsLength: fileRows.length,
            fileInputRef: fileInputRef.current,
            type,
        });

        if (fileRows.length >= MAX_FILE_COUNT) {
            alert(`첨부파일은 최대 ${MAX_FILE_COUNT}개까지 등록 가능합니다.`);
            return;
        }

        if (fileInputRef.current) {
            fileInputRef.current.click();
        } else {
            console.error('❌ fileInputRef가 null입니다.');
        }
    };

    const handleFileInputChange = async (event: ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) {
            return;
        }

        const availableSlots = MAX_FILE_COUNT - fileRows.length;
        const selectedFiles = Array.from(files).slice(0, availableSlots);

        if (selectedFiles.length === 0) {
            alert(`첨부파일은 최대 ${MAX_FILE_COUNT}개까지 등록 가능합니다.`);
            event.target.value = '';
            return;
        }

        try {
            for (const file of selectedFiles) {
                const uploadResult = await uploadFile(file, {
                    groupId: currentGroupId,
                    siteCodeId: '10',
                    entity: 'COMMON',
                    type: 'ATTA',
                    creator: 'admin',
                });
                const newGroupId = uploadResult.groupId || currentGroupId;

                if (!newGroupId) {
                    alert('업로드 결과에 그룹 ID가 없습니다. 관리자에게 문의해주세요.');
                    continue;
                }

                const newRow: FileRow = {
                    id: uploadResult.fileId ?? `${Date.now()}`,
                    name: uploadResult.fileName ?? file.name,
                    extension: (uploadResult.fileName ?? file.name).split('.').pop()?.toUpperCase() || '-',
                    type: uploadResult.contentType ?? file.type ?? '-',
                    size: formatFileSize(uploadResult.fileSize ?? file.size),
                    downloadCount: '0',
                    download: '다운로드',
                    delete: '삭제',
                    fileId: uploadResult.fileId,
                    groupId: newGroupId,
                };

                setFileRows((prev) => [...prev, newRow]);
                setCurrentGroupId(newGroupId);

                onFileUpload?.({
                    fileId: newGroupId,
                    groupId: newGroupId,
                    fileName: newRow.name,
                });
            }
        } catch (error) {
            console.error('파일 업로드 실패:', error);
            alert('파일 업로드 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            event.target.value = '';
        }
    };

    const handleZipDownload = async () => {
        if (!currentGroupId) {
            alert('다운로드할 파일이 없습니다.');
            return;
        }

        try {
            const { blob, fileName } = await downloadFile({
                groupId: currentGroupId,
                type: 'commonZip'
            });
            const downloadName = fileName || `${title.replace(/\s+/g, '_')}.zip`;
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = url;
            anchor.download = downloadName;
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('ZIP 다운로드 실패:', error);
            alert('ZIP 다운로드 중 오류가 발생했습니다.');
        }
    };

    const handleFileDownload = async (row: FileRow) => {
        try {
            if (!row.fileId) {
                alert('파일 ID가 없습니다.');
                return;
            }

            const { blob, fileName } = await downloadFile({
                fileId: row.fileId,
                type: 'common'
            });
            const downloadName = fileName || row.name;
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = url;
            anchor.download = downloadName;
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('파일 다운로드 실패:', error);
            alert('파일 다운로드 중 오류가 발생했습니다.');
        }
    };

    const handleFileDelete = (index: number) => {
        if (type === 'agenda' && onDelete) {
            onDelete();
            return;
        }

        setFileRows((prev) => {
            const next = prev.filter((_, i) => i !== index);
            if (next.length === 0) {
                setCurrentGroupId(undefined);
                onFileUpload?.({ fileId: '', groupId: undefined });
            }
            return next;
        });
    };

    const handleSearchModalOpen = (index: number) => {
        setIsSearchModalOpen(true);
        setCurrentRowIndex(index);
    };

    const handleRegistrantSelect = (row: MemberSearchModalDataType) => {
        setRegistrantRows((prev) =>
            prev.map((item, index) =>
                index === currentRowIndex
                    ? {
                        ...item,
                        user_id: row.userId,
                        name: row.committeeName,
                        phone: row.phone,
                        email: row.email,
                        affiliation: row.affiliation,
                        position: row.position,
                    }
                    : item
            )
        );
    };

    const handleAddRegistrant = () => {
        setRegistrantRows((prev) => [
            ...prev,
            {
                id: String(prev.length + 1),
                user_id: '-',
                name: '-',
                phone: '-',
                email: '-',
                affiliation: '-',
                position: '-',
                search: '찾기',
                delete: '삭제',
            },
        ]);
    };

    const handleRegistrantDelete = (index: number) => {
        setRegistrantRows((prev) => prev.filter((_, i) => i !== index));
    };

    const rowsToRender = isFileType
        ? fileRows.map((row) => ({
            name: row.name,
            extension: row.extension,
            type: row.type,
            size: row.size,
            downloadCount: row.downloadCount,
            download: row.download,
            delete: row.delete,
        }))
        : registrantRows;

    const tableColumns = columnsMap[type];

    return (
        <>
            {isFileType && (
                <section className="flex w-full flex-col">
                    <SubTitle>{title}</SubTitle>
                    <div className="flex w-full items-center justify-between gap-[10px]">
                        <li className="text-[15px] text-[#58616A]">첨부파일은 최대 5개, 100MB이하만 등록 가능합니다.</li>
                        <div className="flex items-center gap-[10px]">
                            <Button width="w-[140px]" fontWeight="bold" onClick={handleZipDownload} disabled={!currentGroupId}>
                                ZIP파일 다운로드
                            </Button>
                            <Button width="w-[113px]" fontWeight="bold" variant="navy" onClick={handleOpenFileDialog}>
                                첨부파일 등록
                            </Button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                className="hidden"
                                onChange={handleFileInputChange}
                            />
                        </div>
                    </div>
                </section>
            )}

            {type === 'contributionRegistrant' && (
                <section className="mt-[20px] flex w-full items-center justify-between">
                    <SubTitle>{title}</SubTitle>
                    <Button width="w-[113px]" fontWeight="bold" variant="navy" onClick={handleAddRegistrant}>
                        기고자 추가
                    </Button>
                </section>
            )}
            <section className="mt-[10px] flex flex-col gap-[15px] self-stretch">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {tableColumns.map((column) => (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rowsToRender.length > 0 ? (
                            rowsToRender.map((row, index) => (
                                <SubTableRowCell
                                    key={index}
                                    row={row}
                                    onClick={row.search ? () => handleSearchModalOpen(index) : undefined}
                                    onDelete={() => (isFileType ? handleFileDelete(index) : handleRegistrantDelete(index))}
                                    onDownload={row.download ? () => handleFileDownload(fileRows[index]) : undefined}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan={tableColumns.length} className="h-40 text-center text-gray-500">
                                    등록된 데이터가 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {!isFileType && (
                    <MemberSearchModalContent
                        isOpen={isSearchModalOpen}
                        onClose={() => setIsSearchModalOpen(false)}
                        setRows={handleRegistrantSelect}
                    />
                )}
            </section>
        </>
    );
};

export default SubTableSection;
