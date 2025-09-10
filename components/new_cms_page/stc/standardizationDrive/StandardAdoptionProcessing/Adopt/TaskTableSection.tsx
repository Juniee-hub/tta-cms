import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import UploadAllModal from '@/components/new_cms/stc/modal/UploadAllModal';

const TITLE = `단체표준안 심의중인 과제목록`;
const TABLE_TITLE = `▶  통신망 기술위원회(TC2)`;

export default function TaskTableSection() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const styles = {
        ctn: `flex flex-col gap-[15px]`,
        titleCtn: `flex items-end justify-between`,
        tableTitle: `flex items-center self-stretch h-12 bg-[#d8e5fd] border-t-[1px] border-t-[#052561]  px-6 border-b-[1px] border-b-[#cdd1d0] `,
        tableTitleText: `font-bold text-[17px] leading-[8.823529411764707%] text-center text-[#052561]`,
    };

    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'taskNum', label: '과제번호', width: 'w-[140px]', className: `text-center` },
        { key: 'draftNum', label: '초안번호', width: 'w-[160px]', className: `text-center` },
        { key: 'standardNumInput', label: '표준번호', width: 'w-full', className: `text-center` },
        { key: 'name', label: '관국문초안명\n영문초안명', width: 'w-full', className: `text-center whitespace-pre-wrap` },
        { key: 'classification', label: '제/개정구분\n(제정,개정)', width: 'w-[120px]', className: `text-center whitespace-pre-wrap` },
        { key: 'revisedStandardNum', label: '개정대상\n표준번호', width: 'w-[220px]', className: `text-center whitespace-pre-wrap` },
        { key: 'isAdopted', label: '채택여부', width: 'w-[160px]', className: `text-center` },
    ];

    const handleUploadAll = () => {
        setIsModalOpen(true);
        //TODO: 클릭 시 표준번호 일괄업로드 팝업 표출 (3-2-2-1)
        // (표준번호 일괄업로드(현재 수기) / 자동채번 불가함으로 인한 yes(채택) - 채택 시 사용자 화면 표출(표준 공고)/ no(미채택) - 미채택은 초안작성중 단계로 진입)
    };
    const handleDownloadForm = () => {
        //TODO: 표준번호 일괄업로드를 위한 엑셀 다운로드
    };

    const mockData = [
        {
            taskNum: `0000-0000`,
            draftNum: '0000-0000-00',
            standardNumInput: '',
            name: `‘영문 초안명’\n‘국문 초안명’`,
            classification: `개정`,
            revisedStandardNum: ``,
            isAdopted: 'Y',
        },
        {
            taskNum: `0000-0000`,
            draftNum: '0000-0000-00',
            standardNumInput: '',
            name: `‘영문 초안명’\n‘국문 초안명’`,
            classification: `개정`,
            revisedStandardNum: `AAAA.AA-00.0000 / A0`,
            isAdopted: 'Y',
        },
        {
            taskNum: `0000-0000`,
            draftNum: '0000-0000-00',
            standardNumInput: '',
            name: `‘영문 초안명’\n‘국문 초안명’`,
            classification: `개정`,
            revisedStandardNum: `AAAA.AA-00.0000 / A0`,
            isAdopted: 'Y',
        },
        {
            taskNum: `0000-0000`,
            draftNum: '0000-0000-00',
            standardNumInput: '',
            name: `‘영문 초안명’\n‘국문 초안명’`,
            classification: `개정`,
            revisedStandardNum: `0`,
            isAdopted: 'Y',
        },
        {
            taskNum: `0000-0000`,
            draftNum: '0000-0000-00',
            standardNumInput: '',
            name: `‘영문 초안명’\n‘국문 초안명’`,
            classification: `개정`,
            revisedStandardNum: `AAAA.AA-00.0000 / A0`,
            isAdopted: 'Y',
        },
        {
            taskNum: `0000-0000`,
            draftNum: '0000-0000-00',
            standardNumInput: '',
            name: `‘영문 초안명’\n‘국문 초안명’`,
            classification: `개정`,
            revisedStandardNum: `AAAA.AA-00.0000 / A0`,
            isAdopted: 'Y',
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <>
            <section className={cn(styles.ctn)}>
                <div className={cn(styles.titleCtn)}>
                    <SectionTitle isBorder={false} className="text-[17px] font-bold">
                        {TITLE}
                    </SectionTitle>
                    <div className="flex items-center gap-[10px]">
                        <Button width="w-[186px]" fontWeight="bold" variant="default" onClick={handleUploadAll}>
                            <Image src="/assets/icon/stc/PLUSBLUE.svg" alt="PLUSBLUE" width={18} height={18} />
                            표준번호 일괄 업로드
                        </Button>
                        <Button
                            width="w-[180px]"
                            fontWeight="bold"
                            variant="default"
                            onClick={() => {
                                handleDownloadForm();
                            }}
                        >
                            <Image src="/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} />
                            CSV 양식 다운로드
                        </Button>
                    </div>
                </div>

                <div>
                    <div className={cn(styles.tableTitle)}>
                        <p className={cn(styles.tableTitleText)}>{TABLE_TITLE}</p>
                    </div>
                    <table className="w-full table-fixed">
                        <thead className="h-12 shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                            <tr>
                                {columns.map((column) => {
                                    return (
                                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                            {column.label}
                                        </TitleTopHeadTableCell>
                                    );
                                })}
                            </tr>
                        </thead>
                        <tbody>
                            {mockDataWithId.map((data, idx) => {
                                return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
            {isModalOpen && <UploadAllModal onClose={setIsModalOpen} />}
        </>
    );
}
