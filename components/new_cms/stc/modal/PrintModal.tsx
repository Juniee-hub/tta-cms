import React, { SetStateAction } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import { useId } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { TitleLeftTable, DataContent } from '@/components/new_cms/stc/table';


/**
 * PrintModal에 전달되는 데이터 인터페이스 정의
 * 표준 제정 제안서 일괄출력 모달에 사용되는 각 데이터 필드를 명확하게 지정합니다.
 *
 * @property {string} comName         제안 단체 또는 개인 명칭
 * @property {string} proposeMan      연락책임자 이름
 * @property {string} tel             전화번호
 * @property {string} fax             팩스번호
 * @property {string} email           이메일 주소
 * @property {string} address         주소
 * @property {string} krName          표준명 (국문)
 * @property {string} enName          표준명 (영문)
 * @property {string} kindStd         과제 구분
 * @property {string} nameType        국문/영문 구분 등
 * @property {string} related         지적재산권 관련 여부
 * @property {string} infoName        정보 입력자 이름
 * @property {string} infoDate        정보 입력 일자
 * @property {string} logoDate        승인 일자
 * @property {string} logoToName      승인자 이름
 * @property {string} proposeDate     제안서 제출일
 * @property {string} entryName       입력자 이름
 */
export interface PrintData {
    comName: string
    proposeMan: string
    tel: string
    fax: string
    email: string
    address: string
    krName: string
    enName: string
    kindStd: string
    nameType: string
    related: string
    infoName: string
    infoDate: string
    logoDate: string
    logoToName: string
    proposeDate: string
    entryName: string
}

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    printData: PrintData
}

export default function PrintModal({ onClose, printData }: Props) {
    const id = useId();
    const PROPONENT_TABLE_DATA = [
        [
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `제안 단체 또는 개인 명칭`,
                },
                content: <DataContent variant="gray">{printData.comName}</DataContent>,
            },
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `연락책임자`,
                },
                content: <DataContent variant="gray">{printData.proposeMan}</DataContent>,
            },
        ],
        [
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `전화`,
                },
                content: <DataContent variant="gray">{printData.tel}</DataContent>,
            },
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `FAX`,
                },
                content: <DataContent variant="gray">{printData.fax}</DataContent>,
            },
        ],
        [
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `E-MAIL`,
                },
                content: <DataContent variant="gray">{printData.email}</DataContent>,
            },
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `주소`,
                },
                content: <DataContent variant="gray">{printData.address}</DataContent>,
            },
        ],
    ];
    const NAME_TABLE_DATA = [
        {
            title: {
                width: 'min-w-[170px] w-[170px]',
                title: `국문`,
            },
            content: <DataContent variant="gray">{printData.krName}</DataContent>,
        },
        {
            title: {
                width: 'min-w-[170px] w-[170px]',
                title: `영문`,
            },
            content: <DataContent variant="gray">{printData.enName}</DataContent>,
        },
    ];
    const CLASSIFICATION_TABLE_DATA = [
        [
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `과제구분`,
                },
                content: <DataContent variant="gray">{printData.kindStd}</DataContent>,
            },
            {
                title: {
                    width: 'min-w-[170px] w-[170px]',
                    title: `국문 / 영문`,
                },
                content: <DataContent variant="gray">{printData.nameType}</DataContent>,
            },
        ],
    ];
    const INTELLECTUAL_TABLE_DATA = [
        {
            title: {
                width: 'min-w-[170px] w-[170px]',
                title: `관련 여부`,
            },
            content: <DataContent variant="gray">{printData.related}</DataContent>,
        },
    ];

    const TITLE = { num: `2025-P0917`, title: `표준 제정 제안서` };
    const CONTENT = {
        desc: `정보통신표준화 운영규정 제35조에 의하여 아래와 같이 표준의 제정을 신청합니다.`,
        content: [
            {
                title: `1. 제안자`,
                data: PROPONENT_TABLE_DATA,
            },
            {
                title: `2. 제안 표준명`,
                data: NAME_TABLE_DATA,
            },
            {
                title: `3. 과제 구분`,
                data: CLASSIFICATION_TABLE_DATA,
            },
            {
                title: `4. 지적재산권 관련사항`,
                data: INTELLECTUAL_TABLE_DATA,
            },
        ],
        bottom: {
            info: { date: printData.infoDate, name: printData.infoName },
            logo: { date: printData.logoDate, to: printData.logoToName },
            attachment: {
                title: `<첨부서류>`,
                content: [`1. 표준안에 관한 설명서 1부`, `2. 표준화 과제안 1부`],
            },
        },
    };

    const styles = {
        ctn: `flex  flex-col items-center gap-[113px] px-[80px] py-[130px] border-[1px] border-solid border-[#cdd1d0]`,
        title: { ctn: `flex flex-col items-center gap-[40px]`, num: `font-bold text-[30px] text-center text-[#1d55b7]`, title: `font-bold text-[44px] text-center text-[#131416]` },
        content: {
            ctn: `w-full flex flex-col items-center gap-[48px] self-stretch`,
            innerCtn: `w-full flex flex-col items-center gap-[48px]`,
            desc: `font-semibold text-[32px] text-center text-[#1e2124]`,
        },
        bottom: {
            ctn: `flex flex-col gap-[65px] self-stretch`,
            info: {
                ctn: `flex flex-col items-end`,
                outerCtn: `flex flex-col  gap-[4px]`,
                innerCtn: `flex items-center gap-[20px]`,
                label: `font-bold text-[19px]text-[#131416]`,
                data: `font-normal text-[14px] text-[#1e2124]`,
            },
            logo: {
                ctn: `flex flex-col items-center gap-[16px]`,
                innerCtn: `flex items-center gap-[16px]`,
                date: `font-semibold text-[24px] text-[#131416]`,
                to: `font-semibold text-[32px] text-[#1e2124]`,
            },
            attachment: { ctn: `flex flex-col gap-[8px] self-stretch`, title: `font-bold text-[17px]  text-[#33363d]`, content: `font-normal text-[17px] text-[#33363d]` },
        },
    };

    const Content = () => {
        return (
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.title.ctn)}>
                    <p className={cn(styles.title.num)}>{TITLE.num}</p>
                    <p className={cn(styles.title.title)}>{TITLE.title}</p>
                </div>
                <div className={cn(styles.content.ctn)}>
                    <p className={cn(styles.content.desc)}>{CONTENT.desc}</p>
                    <div className={cn(styles.content.innerCtn)}>
                        {CONTENT.content.map((item, idx) => (
                            <div key={idx + id} className="w-full">
                                <SectionTitle className="pb-[24px]">{item.title}</SectionTitle>
                                <TitleLeftTable data={item.data} />
                            </div>
                        ))}
                    </div>
                </div>
                <div className={cn(styles.bottom.ctn)}>
                    <div className={cn(styles.bottom.info.ctn)}>
                        <div className={cn(styles.bottom.info.outerCtn)}>
                            <div className={cn(styles.bottom.info.innerCtn)}>
                                <p className={cn(styles.bottom.info.label)}>신청일</p>
                                <p className={cn(styles.bottom.info.data)}>{CONTENT.bottom.info.date}</p>
                            </div>
                            <div className={cn(styles.bottom.info.innerCtn)}>
                                <p className={cn(styles.bottom.info.label)}>신청인</p>
                                <p className={cn(styles.bottom.info.data)}>{CONTENT.bottom.info.name}</p>
                            </div>
                        </div>
                    </div>
                    <div className={cn(styles.bottom.logo.ctn)}>
                        <p className={cn(styles.bottom.logo.date)}>{CONTENT.bottom.logo.date}</p>
                        <div className={cn(styles.bottom.logo.innerCtn)}>
                            <Image src="/cms/assets/images/stc/print-logo.png" alt="print-logo" width={350} height={44} unoptimized />
                            <p className={cn(styles.bottom.logo.to)}>{CONTENT.bottom.logo.to}</p>
                        </div>
                    </div>
                    <div className={cn(styles.bottom.attachment.ctn)}>
                        <p className={cn(styles.bottom.attachment.title)}>{CONTENT.bottom.attachment.title}</p>
                        {CONTENT.bottom.attachment.content.map((item, idx) => (
                            <p className={cn(styles.bottom.attachment.content)} key={id + idx}>
                                {item}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const handlePrint = () => {
        //TODO: 인쇄 이벤트 추가
    };

    const Bottom = () => {
        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    닫기
                </Button>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={() => {
                        handlePrint();
                    }}
                >
                    인쇄
                </Button>
            </>
        );
    };
    return <Modal title="일괄출력" onClose={onClose} width="w-[1300px]" content={<Content />} bottom={<Bottom />} />;
}
