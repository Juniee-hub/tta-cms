'use client';

import LoadingDialog from '@/components/common/form/Loading';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect } from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    wordSeq: string;
}

type FrontKeys = 'termNumber' | 'state' | 'registrationDate' | 'link' | 'koTitle' | 'hanCharacterTitle' | 'enTitle' | 'abbreviation' | 'synonym' | 'mainCategory' | 'subCategory';

type BackKeys = 'remarks' | 'date' | 'committee' | 'source' | 'termDeliberation' | 'oldDBTerm' | 'newNotice' | 'reference';

type FrontData = Record<FrontKeys, string>;
type BackData = Record<BackKeys, string>;

const keyMappingData: Record<FrontKeys | BackKeys, string> = {
    termNumber: '용어번호(*)',
    state: '상태',
    registrationDate: '등록일',
    link: '사용자 링크',
    koTitle: '국문 표제어(대표)(*)',
    hanCharacterTitle: '한자 표제어(*)',
    enTitle: '영문 표제어(*)',
    abbreviation: '약어(*)',
    synonym: '동의어(*)',
    mainCategory: '대분류(*)',
    subCategory: '소분류',
    remarks: '비고',
    date: '날짜',
    committee: '위원',
    source: '출처(*)',
    termDeliberation: '용어심의',
    oldDBTerm: '구DB용어',
    newNotice: '신규공지',
    reference: '참고사항(*)',
};

// 화면 폭을 반 줄(420px)로 쪼개서 쓰는 필드
const HALF_LINE_FIELDS: Array<FrontKeys | BackKeys> = ['termNumber', 'state', 'registrationDate', 'link', 'mainCategory', 'subCategory', 'date', 'committee'];

// 화면에 보이는 순서 고정
const FRONT_FIELDS: FrontKeys[] = ['termNumber', 'state', 'registrationDate', 'link', 'koTitle', 'hanCharacterTitle', 'enTitle', 'abbreviation', 'synonym', 'mainCategory', 'subCategory'];

const BACK_FIELDS: BackKeys[] = ['remarks', 'date', 'committee', 'source', 'termDeliberation', 'oldDBTerm', 'newNotice', 'reference'];

const TermInfoModalContent = ({ isOpen, onClose, wordSeq }: Props) => {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['termInfo', wordSeq],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/koreanHeadword/details`, { params: { wordSeq } });
            return data.result;
        },
        select: (raw: any): { front: FrontData; back: BackData } => {
            const front: FrontData = {
                termNumber: String(raw.wordSeq ?? ''),
                state: String(raw.wordStatusCdNm ?? ''),
                registrationDate: raw.regDate ? dayjs(raw.regDate).format('YYYY-MM-DD') : '',
                link: raw.wordSeq ? `/word/dataView.do?word=${raw.wordSeq}` : '',
                koTitle: String(raw.korSubject ?? ''),
                hanCharacterTitle: String(raw.chnSubject ?? ''),
                enTitle: String(raw.engSubject ?? ''),
                abbreviation: String(raw.shtSubject ?? ''),
                synonym: String(raw.synonym ?? ''), // 서버에 동의어가 별도 key면 맞춰주세요
                mainCategory: String(raw.divBigCdNm ?? ''),
                subCategory: String(raw.divSmlCdNm ?? ''),
            };

            const back: BackData = {
                remarks: String(raw.remark ?? ''),
                date: String(raw.setDate ?? ''),
                committee: String(raw.memberCdNm ?? ''),
                source: String(raw.item1 ?? ''),

                termDeliberation: String(raw.termDeliberation ?? ''), // 없으면 빈 값
                oldDBTerm: String(raw.oldDbTerm ?? ''),
                newNotice: String(raw.newNotice ?? ''),
                reference: String(raw.reference ?? ''),
            };

            return { front, back };
        },
    });

    useEffect(() => {
        document.addEventListener('keydown', (e: KeyboardEvent) => {
            e.key === 'Escape' && onClose();
        });

        return document.removeEventListener('keydown', (e: KeyboardEvent) => {
            e.key === 'Escape' && onClose();
        });
    }, [onClose]);

    if (isLoading) return <LoadingDialog isLoading={true} />;
    if (isError || !data)
        return (
            <ModalLayout title="용어 조회" isOpen={isOpen} onClose={onClose}>
                <div className="p-6 text-center text-red-600">데이터를 불러오는 중 오류가 발생했습니다.</div>
            </ModalLayout>
        );

    const { front, back } = data;

    return (
        <ModalLayout title="용어 조회" isOpen={isOpen} onClose={onClose}>
            <div className="max-h-[calc(100vh-200px)] overflow-y-auto text-[15px]">
                <h3 className="font-semibold text-[#052561]">(*) 서비스 화면에 표시하는 항목</h3>

                <div className="mt-4 border-t border-[#052561]" />
                {/* 앞면(서비스 표기) */}
                <section className="flex w-[1200px] flex-wrap">
                    {FRONT_FIELDS.map((key) => (
                        <div className="flex border-b border-[#CDD1D0] *:px-6 *:py-[10px]" key={key}>
                            <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key]}</h3>
                            <p className={`${HALF_LINE_FIELDS.includes(key) ? 'w-[420px]' : 'w-[1020px]'} text-ellipsis font-medium`} title={front[key] || ''}>
                                {front[key] || '-'}
                            </p>
                        </div>
                    ))}
                </section>

                {/* 중간 안내문 (예시 텍스트 유지) */}
                <p className="py-6 text-center">
                    [TTA_ITWORLD] 보안 강화 사이버 보안 강화는 모든 기업의 최우선 과제이며, 네트워크 디지털 트윈은 다양한 방식으로 IT 인프라의 보안 태세를 개선할 수 있다.
                </p>

                <div className="mt-4 border-t border-[#052561]" />
                {/* 뒷면(관리/참고) */}
                <section className="flex w-[1200px] flex-wrap">
                    {BACK_FIELDS.map((key) => (
                        <div className="flex border-b border-[#CDD1D0] *:px-6 *:py-[10px]" key={key}>
                            <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key]}</h3>
                            <p className={`${HALF_LINE_FIELDS.includes(key) ? 'w-[420px]' : 'w-[1020px]'} text-ellipsis font-medium`} title={back[key] || ''}>
                                {back[key] || '-'}
                            </p>
                        </div>
                    ))}
                </section>

                {/* 의견 입력 */}
                <section className="my-6">
                    <div className="border-t border-[#052561]" />
                    <div className="flex border-b border-[#CDD1D0] *:py-[10px]">
                        <h3 className="flex w-[180px] items-center justify-center bg-[#F4F5F6] font-semibold">의견</h3>
                        <div className="flex w-[1020px] items-center gap-[10px] px-[10px]">
                            <Input name="opinion" />
                            <Button width="w-[74px]" variant="navy" fontWeight="bold">
                                등록
                            </Button>
                        </div>
                    </div>
                </section>

                {/* 수정 버튼 */}
                <section className="flex justify-center">
                    {/* TODO: 수정 버튼 클릭 시 수정 페이지 이동 */}
                    <LinkButton width="w-[108px]" variant="navy" href="/" fontWeight="bold">
                        수정
                    </LinkButton>
                </section>
            </div>
        </ModalLayout>
    );
};

export default TermInfoModalContent;
