import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useMutation } from '@tanstack/react-query';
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
        { key: 'promiseNo', label: '관련 번호', width: 'w-full', className: `text-center` },
        { key: 'stdName', label: '관련 표준명', width: 'w-full', className: `text-center` },
        { key: 'capName', label: '지식재산권자', width: 'w-full', className: `text-center` },
        { key: 'totalCnt', label: '건 수', width: 'w-[100px]', className: `text-center` },
        { key: 'submitDate', label: '제출일', width: 'w-full', className: `text-center` },
    ];


    const { mutateAsync: downloadExcel } = useMutation({
        mutationFn: async () => {
            const apiUrl = `/api/v1/stc/cms/standard/ipr/promise/excel`;
            const response = await axios.post(apiUrl, {}, {
                responseType: 'blob',
                headers: {
                    'Accept': 'application/octet-stream',
                },
            });
            return response;
        },
    });

    const onClickSaveExcelButton = async () => {
        try {
            const response = await downloadExcel();

            // 파일명 파싱 (Content-Disposition 헤더에서 추출)
            const contentDisposition = response.headers['content-disposition'] || response.headers['Content-Disposition'];
            let fileName = `ipr_promise_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '').replace(/-/g, '')}.csv`;

            if (contentDisposition) {
                // filename*=UTF-8'' 형식 처리
                if (contentDisposition.includes("filename*=UTF-8''")) {
                    fileName = contentDisposition
                        .split("filename*=UTF-8''")[1]
                        .replace(/"/g, '')
                        .split(';')[0]
                        .trim();
                }
                // filename="..." 형식 처리
                else if (contentDisposition.includes('filename=')) {
                    const matches = /filename=["']?([^"';]+)["']?/i.exec(contentDisposition);
                    if (matches?.[1]) {
                        fileName = matches[1].replace(/"/g, '').trim();
                    }
                }

                // URL 디코딩
                try {
                    fileName = decodeURIComponent(fileName);
                } catch (e) {
                    // 디코딩 실패 시 원본 사용
                }
            }

            // Blob 생성 및 다운로드
            const blob = new Blob([response.data], {
                type: response.headers['content-type'] || 'application/octet-stream',
            });

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드 중 오류가 발생했습니다.');
        }
    };

    const handleRowClick = (data: any) => {
        // 목록 데이터를 sessionStorage에 저장
        if (typeof window !== 'undefined') {
            sessionStorage.setItem('iprPromiseListData', JSON.stringify(data));
        }
        router.push(`/apps/STC/iprProcessing/writtenCommitment/detail?promiseNo=${data.promiseNo}`);
    };

    return (
        <>
            <TableContainer
                variant="titleTop"
                totalCount={totalCount}
                buttons={
                    <>
                        <Button
                            width="w-[120px]"
                            fontWeight="bold"
                            variant="default"
                            onClick={() => {
                                onClickSaveExcelButton();
                            }}
                        >
                            <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                            엑셀 저장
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
                    return (
                        <TitleTopTableRowCell
                            key={data.id + idx}
                            data={data}
                            columns={columns}
                            onClick={(id, key) => {
                                // 목록 데이터를 sessionStorage에 저장
                                if (typeof window !== 'undefined') {
                                    sessionStorage.setItem('iprPromiseListData', JSON.stringify(data));
                                }
                                // 상세 페이지로 이동
                                router.push(`/apps/STC/iprProcessing/writtenCommitment/detail?promiseNo=${data.promiseNo}`);
                            }}
                        />
                    );
                })}
            />
        </>
    );
};

export default TableSection;
