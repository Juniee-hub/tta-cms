import React, { SetStateAction } from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';
import TitleLeftTable from '../table/TitleLeftTable/TitleLeftTable';
import Input from '@/components/ui/new-cms/Input';
import DatePicker from '../input/DatePicker';

interface Props {
    onClose: () => void;
    onSearch: () => void;
}

export default function SearchCommitteeNameModal({ onClose, onSearch }: Props) {
    const table_title_data = [
        {
            title: { width: 'w-[210px]', title: `검색항목`, className: `font-semibold items-start`, innerClassName: `items-start justify-start` },
            content: `검색어`,
            contentClassName: `font-semibold gap-[10px] bg-[#e6e8ea]`,
            className: `h-[48px]`,
            rowClassName: `border-0`,
        },
    ];
    const table_data = [
        {
            title: { width: 'w-[210px]', title: `상위위원회 코드`, className: `font-semibold` },
            content: <Input name="상위위원회 코드" />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회 코드`, className: `font-semibold` },
            content: <Input name="위원회 코드" />,
        },

        {
            title: { width: 'w-[210px]', title: `위원회명(한글명)`, className: `font-semibold` },
            content: <Input name="위원회명(한글명)" />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회명(영문)`, className: `font-semibold` },
            content: <Input name="위원회명(영문)" />,
        },
        {
            title: { width: 'w-[210px]', title: `활동시작일`, className: `font-semibold` },
            content: <DatePicker width="w-full" />,
        },
        {
            title: { width: 'w-[210px]', title: `활동종료일`, className: `font-semibold` },
            content: <DatePicker width="w-full" />,
        },
    ];

    const Content = () => {
        return (
            <div>
                <TitleLeftTable variant="darkGray" data={table_title_data} className="border-t-[#052561]" />
                <TitleLeftTable variant="gray" data={table_data} />
            </div>
        );
    };

    const Bottom = () => {
        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose();
                    }}
                >
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSearch}>
                    검색
                </Button>
            </>
        );
    };
    return <Modal title="위원회 검색" onClose={onClose} width="w-[770px]" content={<Content />} bottom={<Bottom />} />;
}
