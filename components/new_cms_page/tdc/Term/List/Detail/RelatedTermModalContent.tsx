'use client';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Pagination from '@/components/new_cms/common/Pagination';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { ceil } from 'lodash';
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setRelatedTerms: Dispatch<SetStateAction<string[]>>;
}

// === 임시 목업 ===
const mockData = [
    { id: '00', termNumber: '252694-1', koTitle: '생성형 AI', enTitle: '-', mainCategory: '제안용어' },
    { id: '01', termNumber: '252694-1', koTitle: '사용중인 개별 디바이스', enTitle: '-', mainCategory: '제안용어' },
    { id: '02', termNumber: '252694-1', koTitle: '보안강화 사이버 보안', enTitle: '-', mainCategory: '제안용어' },
    { id: '03', termNumber: '252694-1', koTitle: '기계 판독 가능 문서', enTitle: '-', mainCategory: '용어사전' },
    { id: '04', termNumber: '252694-1', koTitle: '위협사냥', enTitle: '-', mainCategory: '용어사전' },
    { id: '05', termNumber: '252694-1', koTitle: '서비스형 랜섬웨이', enTitle: '-', mainCategory: '용어사전' },
    { id: '06', termNumber: '252694-1', koTitle: '엔드포인트 탐지 및 대응', enTitle: '-', mainCategory: '용어사전' },
    { id: '07', termNumber: '252694-1', koTitle: '인공지능 반도체', enTitle: '-', mainCategory: '용어사전' },
    { id: '08', termNumber: '252694-1', koTitle: 'MIMO', enTitle: '-', mainCategory: '제안용어' },
    { id: '09', termNumber: '252694-1', koTitle: 'EU 개인정보보호법', enTitle: '-', mainCategory: '제안용어' },
    { id: '10', termNumber: '252694-1', koTitle: '신원 및 접근 관리', enTitle: '-', mainCategory: '제안용어' },
];

const columns = [
    { key: 'checkbox', label: '', width: 'w-[50px]' },
    { key: 'termNumber', label: '번호', width: 'w-[200px]' },
    { key: 'koTitle', label: '국문 표제어', width: 'flex-[1_0_0]' },
    { key: 'enTitle', label: '영문 표제어', width: 'flex-[1_0_0]' },
    { key: 'mainCategory', label: '대분류', width: 'flex-[1_0_0]' },
];

type FormValues = {
    schSubject: string; // 표제어
    schContents: string; // 내용
};

type ServerItem = {
    divBigCdNm: any;
    engSubject: any;
    korSubject: any;
    wordSeq: any;
    id: string | number;
    termNumber: string;
    koTitle: string;
    enTitle: string;
    mainCategory: string;
};

type ServerResponse = {
    list: ServerItem[];
    totalCount: number;
};

const RelatedTermModalContent = ({ isOpen, onClose, setRelatedTerms }: Props) => {
    // 페이지네이션 상태
    const [currentPage, setCurrentPage] = useState(1);
    const renderCount = 10; // 페이지당 렌더 개수(=size)

    // 선택된 행
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    // 폼 세팅
    const { control, handleSubmit, watch, reset } = useForm<FormValues>({
        defaultValues: { schSubject: '', schContents: '' },
    });

    const schSubject = watch('schSubject');
    const schContents = watch('schContents');

    // 서버 호출
    const { data, isLoading, isFetching } = useQuery({
        queryKey: ['relatedTerms', { schSubject, schContents, page: currentPage, size: renderCount }],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/write/relatedTermsPopup`, {
                params: {
                    schSubject,
                    schContents,
                    page: currentPage,
                    size: renderCount,
                },
            });
            // 서버 응답 구조에 맞게 변환
            // 아래는 가정 예시입니다. 실제 응답에 맞춰 매핑하세요.
            const result = data?.result ?? {};
            const list: ServerItem[] = result.items ?? [];
            const totalCount: number = result.pagination.totalCount ?? list.length ?? 0;
            return { list, totalCount } as ServerResponse;
        },
    });

    // 렌더용 데이터(서버 없을 때 목업 대체)
    const rows: ServerItem[] = useMemo(() => {
        const fromServer = data?.list ?? [];
        if (fromServer.length > 0) return fromServer;
        return [];
    }, [data?.list]);

    const totalCount = data?.totalCount ?? 30;

    useEffect(() => {
        document.addEventListener('keydown', (e: KeyboardEvent) => {
            e.key === 'Escape' && onClose();
        });

        return document.removeEventListener('keydown', (e: KeyboardEvent) => {
            e.key === 'Escape' && onClose();
        });
    }, [onClose]);

    // 검색 버튼 핸들러: 페이지를 1로 리셋하고 refetch 트리거(쿼리키가 바뀌므로 자동 실행)
    const onSearch = () => {
        setCurrentPage(1);
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    const handleRowSelect = (id: string) => {
        if (selectedRows.includes(id)) {
            setSelectedRows((prev) => prev.filter((row) => row !== id));
        } else {
            setSelectedRows((prev) => [...prev, id]);
        }
    };

    const handleSelectClick = () => {
        // 현재 테이블에서 선택된 항목의 koTitle을 수집
        const selectedTitles = selectedRows.map((id) => rows.find((r) => String(r.wordSeq) === id)?.korSubject || '').filter(Boolean);
        setRelatedTerms(selectedTitles);
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="관련어 찾기">
            {/* 검색 영역 */}
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <form className="flex w-[1228px] items-center" onSubmit={handleSubmit(onSearch)}>
                    <h3 className="h-11 w-[60px] content-center">표제어</h3>
                    <Controller name="schSubject" control={control} render={({ field }) => <Input {...field} name="schSubject" className="w-[360px]" placeholder="표제어를 입력하세요." />} />

                    <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />

                    <h3 className="h-11 w-[60px] content-center">내용</h3>
                    <Controller
                        name="schContents"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                name="schContents"
                                placeholder="검색어를 입력하세요."
                                className="flex w-[360px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                            />
                        )}
                    />

                    <Button width="w-[86px]" variant="navy" fontWeight="bold" type="submit" className="ml-2" disabled={isFetching}>
                        {isFetching ? '검색중…' : '검색'}
                    </Button>
                </form>
            </section>

            {/* 테이블 */}
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <table className="w-[1300px] table-fixed">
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
                        {rows &&
                            rows.length > 0 &&
                            rows.map((data) => (
                                <TableRowCell
                                    key={String((data as any).id ?? data.wordSeq)}
                                    data={{
                                        // TableRowCell에서 참조하는 키가 columns와 맞아야 합니다.
                                        id: String((data as any).id ?? data.wordSeq),
                                        //@ts-ignore
                                        termNumber: data.wordSeq,
                                        koTitle: data.korSubject,
                                        enTitle: data.engSubject,
                                        mainCategory: data.divBigCdNm,
                                    }}
                                    columns={columns}
                                    isSelected={selectedRows.includes(String((data as any).id ?? data.wordSeq))}
                                    onSelect={(id: string | number) => handleRowSelect(String(id))}
                                    isUnClickable
                                />
                            ))}
                        {isLoading && (
                            <tr>
                                <td className="p-6 text-center text-sm text-gray-500" colSpan={columns.length}>
                                    로딩 중…
                                </td>
                            </tr>
                        )}
                        {!isLoading && rows.length === 0 && (
                            <tr>
                                <td className="p-6 text-center text-sm text-gray-500" colSpan={columns.length}>
                                    검색 결과가 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>

            {/* 하단 영역 */}
            <section className="mt-6 flex items-center justify-between">
                <Button width="w-[108px]" fontWeight="bold" onClick={handleSelectClick}>
                    선택
                </Button>

                <Pagination totalPage={ceil(totalCount / renderCount)} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />

                <div className="w-[120px]" />
            </section>
        </ModalLayout>
    );
};

export default RelatedTermModalContent;
