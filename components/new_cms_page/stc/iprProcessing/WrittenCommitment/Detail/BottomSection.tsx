'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';
import axios from '@/lib/axios';
import { useMutation } from '@tanstack/react-query';
import Image from 'next/image';

interface Props {
    iprPromiseDetail: any;
}

export default function BottomSection({ iprPromiseDetail }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const promiseNo = searchParams.get('promiseNo');

    const onClickListButton = () => {
        router.push('/apps/STC/iprProcessing/writtenCommitment');
    };

    const onClickSaveButton = () => {
        //TODO: 관련 제안서,표준화과제,표준공고의 IPR 유무 상태값 변경
    };

    const { mutateAsync: downloadExcel, isPending: isDownloading } = useMutation({
        mutationFn: async () => {
            const apiUrl = `/api/v1/stc/cms/standard/ipr/promise/excel`;
            const response = await axios.post(apiUrl, {}, {
                responseType: 'blob',
            });

            // Content-Disposition 헤더에서 파일명 추출
            const contentDisposition = response.headers['content-disposition'];
            let fileName = `IPR확약서_${new Date().toISOString().split('T')[0]}.xlsx`;

            if (contentDisposition) {
                // filename*=UTF-8'' 형식 처리
                if (contentDisposition.includes("filename*=UTF-8''")) {
                    fileName = contentDisposition
                        .split("filename*=UTF-8''")[1]
                        .replace(/"/g, '');
                }
                // filename= 형식 처리
                else {
                    const matches = /filename=([^;]+)/.exec(contentDisposition);
                    if (matches?.[1]) {
                        fileName = matches[1].replace(/"/g, '');
                    }
                }
                // URL 디코딩
                fileName = decodeURIComponent(fileName);
            }

            // Blob 생성 및 다운로드
            const blob = new Blob([response.data], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            });

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });

    const onClickExcelButton = async () => {
        try {
            await downloadExcel();
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
        }
    };

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                    right: (
                        <>
                            <Button
                                width="w-[120px]"
                                fontWeight="bold"
                                variant="default"
                                onClick={onClickExcelButton}
                                disabled={isDownloading}
                            >
                                <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                                엑셀 저장
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                접수확인
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
}
