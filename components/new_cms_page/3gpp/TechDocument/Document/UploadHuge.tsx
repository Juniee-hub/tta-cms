'use client';

import axios from '@/lib/axios';
import { CloseOutlined, DeleteOutlined, DownloadOutlined, InboxOutlined, MinusCircleOutlined, PlayCircleOutlined, ReloadOutlined, UploadOutlined } from '@ant-design/icons';
import { Button, message, Space, Table, Tag, Tooltip, Typography, Upload, UploadFile, UploadProps } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useMemo, useState } from 'react';

const { Link: ALink, Text } = Typography;

type Props = {
    onClose: () => void;
    uploadType: string;
};

type KipoItem = {
    kipoDocSeq: number;
    originalName: string;
    newName: string;
    url: string;
    fileSize: number;
    totalCount: number;
    successCount: number;
    failureCount: number;
    failureFileName?: string;
    failureUrl?: string;
    failureFileSize?: number;
    stateName: 'READY' | 'PROCESSING' | 'DONE' | 'FAIL' | string;
    createdDate: string;
    creator: string;
};

type KipoListResponse = {
    code: string;
    message: string;
    data: {
        kipoTechDocDetailList: {
            content: KipoItem[];
            totalElements: number;
            totalPages: number;
            number: number; // 0-base
            size: number;
            numberOfElements: number;
            first: boolean;
            last: boolean;
        };
    };
};

type Row = {
    key: string;
    seq: number;
    kipoDocSeq: number;
    originalName: string;
    stateName: KipoItem['stateName'];
    totalCount: number;
    successCount: number;
    failureCount: number;
    failureUrl?: string;
    createdDate: string;
    failureFileName?: string;
};

const BASE = process.env.NEXT_PUBLIC_3GPP_API_URL as string;
const UPLOAD_URL = `${BASE}/documents/kipo/create`;
const XML_UPLOAD_URL = `${BASE}/documents/create-files`;
const LIST_URL = `${BASE}/documents/kipo`;
const EXTRACT_URL = `${BASE}/documents/kipo/extract`;

const PAGE_SIZE_DEFAULT = 10;

const getFilenameFromDisposition = (cd?: string) => {
    if (!cd) return undefined;

    const utf8 = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(cd);
    if (utf8?.[1]) return decodeURIComponent(utf8[1]);
    const ascii = /filename\s*=\s*"([^"]+)"/i.exec(cd) || /filename\s*=\s*([^;]+)/i.exec(cd);
    return ascii?.[1]?.trim();
};

const downloadFailureZip = async (row: Row) => {
    if (!row.failureFileName) {
        message.warning('실패 파일이 없습니다.');
        return;
    }

    try {
        message.info('파일 다운로드 중입니다...');

        const url = `${BASE}/download?path=${encodeURIComponent(row.failureFileName)}`;

        const res = await axios.get(url, {
            responseType: 'blob',
            headers: {
                Accept: 'application/zip,application/octet-stream',
            },
            // 필요 시 withCredentials: true,
        });

        // 에러가 blob(JSON)로 올 수 있으니 간단히 감지
        const blob = res.data as Blob;
        if (blob.type?.includes('application/json')) {
            const text = await blob.text();
            try {
                const j = JSON.parse(text);
                message.error(j?.message || '다운로드 중 오류가 발생했습니다.');
            } catch {
                message.error('다운로드 중 오류가 발생했습니다.');
            }
            return;
        }

        // 파일명 추출 (헤더가 없으면 fallback)
        const cd = res.headers?.['content-disposition'] as string | undefined;
        const fallbackName = row.failureFileName.split('/').pop() || 'failure.zip';
        const filename = getFilenameFromDisposition(cd) || fallbackName;

        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(objectUrl);
    } catch (e: any) {
        // 401/403 등 처리
        const status = e?.response?.status;
        if (status === 401 || status === 403) {
            message.error('인증이 필요합니다. 다시 로그인해 주세요.');
        } else {
            message.error('다운로드 중 오류가 발생했습니다.');
        }
    }
};

const UploadHuge = ({ onClose, uploadType }: Props) => {
    const [fileList, setFileList] = useState<UploadFile[]>([]);
    const [submitting, setSubmitting] = useState(false);

    const [rows, setRows] = useState<Row[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZE_DEFAULT);
    const [loadingList, setLoadingList] = useState(false);

    const [extracting, setExtracting] = useState<Record<number, boolean>>({});
    const [tableY, setTableY] = useState<number>(400);

    // 모달 내부에서만 스크롤되도록 본문 높이에 맞춰 Table body 높이 계산
    useEffect(() => {
        const calc = () => {
            const candidate = Math.round(window.innerHeight * 0.55);
            setTableY(Math.max(320, Math.min(candidate, 600)));
        };
        calc();
        window.addEventListener('resize', calc);
        return () => window.removeEventListener('resize', calc);
    }, []);

    // ESC 닫기
    useEffect(() => {
        const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [onClose]);

    const uploadProps: UploadProps = useMemo(
        () => ({
            multiple: true,
            fileList,
            maxCount: 1,
            beforeUpload: () => false,
            onRemove: (file) => {
                setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
                return true;
            },
            onChange: ({ fileList: newList }) => setFileList(newList),
            accept: '.zip,.xml,.txt,.csv,.json',
        }),
        [fileList]
    );

    const fetchList = async (page1 = page, size1 = pageSize) => {
        if (uploadType === 'xml') return;

        try {
            setLoadingList(true);
            const params = { page: page1 - 1, size: size1 };
            const { data } = await axios.get<KipoListResponse>(LIST_URL, { params });
            const list = data?.data?.kipoTechDocDetailList;

            const content: KipoItem[] = list?.content ?? [];
            const mapped: Row[] = content.map((it, idx) => ({
                key: `${it.kipoDocSeq}-${it.newName}-${idx}`,
                seq: (page1 - 1) * size1 + (idx + 1),
                kipoDocSeq: it.kipoDocSeq,
                originalName: it.originalName,
                stateName: it.stateName,
                totalCount: it.totalCount,
                successCount: it.successCount,
                failureCount: it.failureCount,
                failureUrl: it.failureUrl,
                createdDate: it.createdDate,
                failureFileName: it.failureFileName,
            }));

            setRows(mapped);
            setTotal(list?.totalElements ?? 0);
        } catch {
            message.error('목록 조회 중 오류가 발생했습니다.');
        } finally {
            setLoadingList(false);
        }
    };

    const handleSubmit = async () => {
        if (!fileList.length) {
            message.warning('업로드할 파일을 추가하세요.');
            return;
        }
        try {
            setSubmitting(true);
            for (const f of fileList) {
                const blob = f.originFileObj;
                if (!blob) continue;
                const formData = new FormData();
                if (uploadType === 'xml') {
                    formData.append('files', blob, f.name);

                    await axios.post(XML_UPLOAD_URL, formData, {
                        headers: { 'Content-Type': 'multipart/form-data' },
                    });
                } else {
                    formData.append('file', blob, f.name);

                    await axios.post(UPLOAD_URL, formData, {
                        headers: { 'Content-Type': 'multipart/form-data' },
                    });
                }
            }
            message.success('업로드가 완료되었습니다.');
            setFileList([]);
            setPage(1);
            await fetchList(1, pageSize);
        } catch {
            message.error('업로드 중 오류가 발생했습니다.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleExtract = async (kipoDocSeq: number) => {
        try {
            setExtracting((m) => ({ ...m, [kipoDocSeq]: true }));
            await axios.post(`${EXTRACT_URL}?kipoDocSeq=${kipoDocSeq}`);
            message.success('실행 요청이 접수되었습니다.');
            await fetchList(page, pageSize);
        } catch {
            message.error('실행 처리 중 오류가 발생했습니다.');
        } finally {
            setExtracting((m) => ({ ...m, [kipoDocSeq]: false }));
        }
    };

    useEffect(() => {
        fetchList(1, pageSize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const columns = [
        {
            title: '번호',
            dataIndex: 'seq',
            key: 'seq',
            width: 90,
            align: 'center' as const,
            render: (v: number) => String(v).padStart(3, '0'),
        },
        {
            title: '업로드 파일명',
            dataIndex: 'originalName',
            key: 'originalName',
            ellipsis: true,
        },
        {
            title: '처리 상태',
            dataIndex: 'stateName',
            key: 'stateName',
            width: 140,
            align: 'center' as const,
            render: (state: Row['stateName'], row: Row) => {
                const isAllOk = state === 'DONE' && row.failureCount === 0;
                const isProcessing = state === 'PROCESSING';
                const color = isProcessing ? 'processing' : isAllOk ? undefined : 'error';
                return <Tag color={color}>{state}</Tag>;
            },
        },
        {
            title: '실행',
            key: 'action',
            width: 110,
            align: 'center' as const,
            render: (_: any, row: Row) => {
                const loading = !!extracting[row.kipoDocSeq];
                const disabled = row.stateName === 'PROCESSING';
                if (row.stateName === 'DONE') {
                    return (
                        <Tooltip title="문서 추출 완료">
                            <Button size="small" type="primary" icon={<MinusCircleOutlined />} loading={loading} disabled={true}>
                                완료
                            </Button>
                        </Tooltip>
                    );
                }
                return (
                    <Tooltip title="문서 추출 실행">
                        <Button size="small" type="primary" icon={<PlayCircleOutlined />} loading={loading} disabled={disabled} onClick={() => handleExtract(row.kipoDocSeq)}>
                            실행
                        </Button>
                    </Tooltip>
                );
            },
        },
        {
            title: '총/성공/실패',
            key: 'counts',
            width: 180,
            align: 'center' as const,
            render: (_: any, row: Row) => (
                <Text>
                    {row.totalCount ?? 0}/{row.successCount ?? 0}/<Text type={row.failureCount ? 'danger' : undefined}>{row.failureCount ?? 0}</Text>
                </Text>
            ),
        },
        {
            title: '실패목록',
            dataIndex: 'failureUrl',
            key: 'failureUrl',
            width: 160,
            align: 'center' as const,
            render: (_url?: string, row?: Row) =>
                row?.failureFileName ? (
                    <Button size="small" icon={<DownloadOutlined />} onClick={() => downloadFailureZip(row)}>
                        실패 ZIP
                    </Button>
                ) : (
                    <Text type="secondary">-</Text>
                ),
        },
        {
            title: '업로드 일시',
            dataIndex: 'createdDate',
            key: 'createdDate',
            width: 200,
            render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm:ss'),
        },
    ];

    return (
        // 부모 모달에서 body에 overflow:auto를 주었기 때문에,
        // 내부 섹션은 일반 레이아웃만 잡아도 스크롤이 잘 동작합니다.
        <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {uploadType === 'zip' ? (
                <div className=" place-self-start px-5 text-[15px] font-normal">
                    <li>압축 파일을 드래그&드롭하여 등록해주세요.</li>
                    <li>압축 파일의 구성은 특허청에서 전달 받은 폴더 구조를 벗어나면 안되며, 확장자 ZIP으로 압축하여 등록해주세요.</li>
                    <li>파일 업로드 및 파싱에 다소 시간이 소요 되니 화면을 벗어 나지 마십시오.</li>
                </div>
            ) : (
                <div className=" place-self-start px-5 text-[15px] font-normal">
                    <li>XML 파일로 문서 정보 등록</li>
                    <li>TDOC_NUM 기준으로 동일한 경우 기존 정보 업데이트 처리 됩니다.</li>
                    <li>한번에 등록 가능한 파일의 개수는 ###개 입니다.</li>
                    <li>파일 업로드 및 파싱에 다소 시간이 소요 되니 화면을 벗어 나지 마십시오</li>
                    <li>파일 업로드 완료 후 업로드 및 DB 저장 처리 결과를 팝업 노출하며 성공한 파일의 경우는 정상 DB저장 되며 실패한 파일은 예외 처리 됩니다.</li>
                    <li>실패한 파일만 모아 다시 시도해주세요.</li>
                    <li>Docx, pdf 파일의 등록은 TDOC_NUM. 확장자 형식으로 파일을 저장하고 특정 경로에 직접 등록하여야 합니다.</li>
                    <p>예) 파일 업로드 PATH additionalDocument/년도/월, 년도 및 월은 문서 공개일자에서 년도와 월에 해당합니다.</p>
                </div>
            )}

            <div style={{ flex: '0 0 auto' }}>
                <Upload.Dragger {...uploadProps} style={{ padding: 16 }}>
                    <p className="ant-upload-drag-icon">
                        <InboxOutlined />
                    </p>
                    <p className="ant-upload-text">여기로 파일을 드래그하거나 클릭하여 선택하세요</p>
                    <p className="ant-upload-hint">파일을 한번에 하나씩 올릴 수 있습니다.</p>
                </Upload.Dragger>
            </div>

            <div style={{ flex: '0 0 auto' }}>
                <Space wrap>
                    <Button type="primary" icon={<UploadOutlined />} onClick={handleSubmit} loading={submitting} disabled={!fileList.length}>
                        업로드 시작
                    </Button>
                    <Button icon={<ReloadOutlined />} onClick={() => fetchList(page, pageSize)} loading={loadingList}>
                        새로고침
                    </Button>
                    <Button icon={<DeleteOutlined />} onClick={() => setFileList([])} disabled={!fileList.length}>
                        초기화(파일)
                    </Button>
                    <Button icon={<CloseOutlined />} onClick={onClose}>
                        닫기 (ESC)
                    </Button>
                </Space>
            </div>

            {uploadType === 'zip' && (
                <div style={{ flex: '1 1 auto', minHeight: 0 }}>
                    <Table<Row>
                        rowKey="key"
                        columns={columns}
                        dataSource={rows}
                        size="middle"
                        sticky
                        loading={loadingList && !rows.length}
                        scroll={{ y: tableY, x: true }}
                        pagination={{
                            current: page,
                            pageSize,
                            total,
                            showSizeChanger: true,
                            pageSizeOptions: [5, 10, 20, 50],
                            onChange: async (p, s) => {
                                setPage(p);
                                setPageSize(s);
                                await fetchList(p, s);
                            },
                        }}
                        locale={{
                            emptyText: rows.length ? '표시할 데이터가 없습니다.' : '업로드 후 또는 새로고침 시 업로드 이력이 표시됩니다.',
                        }}
                    />
                </div>
            )}
        </section>
    );
};

export default UploadHuge;
