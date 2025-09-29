import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onBack: React.Dispatch<SetStateAction<boolean>>;
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function CheckChangedDataModal({ onBack, onClose }: Props) {
    const styles = {
        ctn: `flex gap-[20px]`,
        tableCtn: `flex gap-2.5 flex-col`,
        table: `w-[604px]`,
        text: `font-medium text-[17px] text-[#1e2124]`,
    };

    const Content = () => {
        const columns = [
            {
                key: 'id',
                label: 'No',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-종류',
                label: '종류',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-표준번호',
                label: '표준\n번호',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-제개정구분',
                label: '제개정\n구분',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-표준명',
                label: '표준명',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-제/개정일',
                label: '제/\n개정일',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-제정PG',
                label: '제정\nPG',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-담당PG',
                label: '담당\nPG',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-검토결과',
                label: '검토\n결과',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-검토내용(1)',
                label: '검토\n내용(1)',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-검토내용(2)',
                label: '검토\n내용(2)',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-비고',
                label: '비고',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-검토이력',
                label: '검토\n이력',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
            {
                key: 'isChanged-유지횟수',
                label: '유지\n횟수',
                width: 'w-[calc(604px/14)]',
                className: `text-center  max-h-[56px] !px-0 !py-2.5`,
                innerClassName: `p-0 max-h-[56px]`,
                textClassName: `font-bold text-[12px]  text-center text-[#052561] leading-[130%]`,
            },
        ];

        const mockDataDefault = [
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
        ];
        const mockDataModify = [
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: true, text: `` },
                'isChanged-검토결과': { changed: true, text: `` },
                '검토내용(1)': { changed: true, text: `` },
                '검토내용(2)': { changed: true, text: `` },
                'isChanged-비고': { changed: true, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: true, text: `` },
                'isChanged-표준명': { changed: true, text: `` },
                'isChanged-제/개정일': { changed: true, text: `` },
                'isChanged-제정PG': { changed: true, text: `` },
                'isChanged-담당PG': { changed: true, text: `` },
                'isChanged-검토결과': { changed: true, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
            {
                id: '',
                'isChanged-종류': { changed: false, text: `` },
                'isChanged-표준번호': { changed: false, text: `` },
                'isChanged-제개정구분': { changed: false, text: `` },
                'isChanged-표준명': { changed: false, text: `` },
                'isChanged-제/개정일': { changed: false, text: `` },
                'isChanged-제정PG': { changed: false, text: `` },
                'isChanged-담당PG': { changed: false, text: `` },
                'isChanged-검토결과': { changed: false, text: `` },
                '검토내용(1)': { changed: false, text: `` },
                '검토내용(2)': { changed: false, text: `` },
                'isChanged-비고': { changed: false, text: `` },
                'isChanged-검토이력': { changed: false, text: `` },
                'isChanged-유지횟수': { changed: false, text: `` },
            },
        ];

        return (
            <div>
                <div className={cn(styles.ctn)}>
                    <div className={cn(styles.tableCtn)}>
                        <p className={cn(styles.text)}>기존정보</p>
                        <div className={cn(styles.table)}>
                            <table className="w-full table-fixed">
                                <thead
                                    className="border-t border-[#052561] 
                                "
                                >
                                    <tr>
                                        {columns.map((column) => {
                                            return (
                                                <TitleTopHeadTableCell
                                                    variant="gray"
                                                    key={column.key}
                                                    keyName={column.key}
                                                    width={column.width}
                                                    className={column.className}
                                                    innerClassName={column.innerClassName}
                                                    textClassName={column.textClassName}
                                                >
                                                    {column.label}
                                                </TitleTopHeadTableCell>
                                            );
                                        })}
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockDataDefault.map((data, idx) => {
                                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="h-[48px] min-h-[48px] !p-0" />;
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className={cn(styles.tableCtn)}>
                        <p className={cn(styles.text)}>수정정보</p>
                        <div className={cn(styles.table)}>
                            <table className="w-full table-fixed">
                                <thead className="border-t border-[#052561] ">
                                    <tr>
                                        {columns.map((column) => {
                                            return (
                                                <TitleTopHeadTableCell
                                                    variant="gray"
                                                    key={column.key}
                                                    keyName={column.key}
                                                    width={column.width}
                                                    className={column.className}
                                                    innerClassName={column.innerClassName}
                                                    textClassName={column.textClassName}
                                                >
                                                    {column.label}
                                                </TitleTopHeadTableCell>
                                            );
                                        })}
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockDataModify.map((data, idx) => {
                                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="h-[48px] min-h-[48px] !p-0" />;
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="mt-[24px] flex justify-center">
                    <p className={cn(styles.text)}>CMS_STN_0471~0472</p>
                </div>
            </div>
        );
    };

    function handleBack() {
        onClose(false);
        onBack(true);
    }

    const handleSave = () => {
        //TODO: 결과 최종 업로드
    };

    const Bottom = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleBack}>
                    돌아가기
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    업로드
                </Button>
            </>
        );
    };
    return <Modal title="CMS_STN_0471~0472" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
