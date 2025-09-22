import React, { SetStateAction } from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    targetKey: string | null;
    onClose: React.Dispatch<SetStateAction<boolean>>;
    onSelect: (representative: string) => void;
}

export default function SearchCommitteeRepresentativeModal({ onClose, onSelect }: Props) {
    const columns = [
        { key: 'clickableBlue', label: '성명', width: 'w-[120px]', className: `text-center` },
        { key: '직책', label: '직책', width: 'w-[160px]', className: `text-center` },
        { key: 'E-mail', label: 'E-mail', width: 'w-[190px]', className: `text-center` },
        { key: '연락처', label: '연락처', width: 'w-[190px]', className: `text-center` },
    ];

    const mockData = [
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
        {
            clickableBlue: {
                text: '홍길동',
                onClick: () => {
                    onSelect('홍길동');
                },
            },
            직책: `직책명`,
            'E-mail': `email@email.com`,
            연락처: `000-0000-0000`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const handleSubmit = () => {
        //TODO: 검색 이벤트 추가
    };

    const Content = () => {
        return (
            <div className="flex flex-col gap-[24px]">
                <div className="flex items-center gap-[12px] self-stretch bg-[#ecf2fe] px-[34px] py-4">
                    <div className="flex h-[44px] w-full items-center gap-2.5">
                        <Input placeholder="검색어를 입력해주세요." name="검색어" />
                        <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSubmit}>
                            검색
                        </Button>
                    </div>
                </div>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] ">
                        <tr>
                            {columns.map((column) => (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {mockDataWithId.map((data, idx) => {
                            return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                        })}
                    </tbody>
                </table>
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
                        onClose(false);
                    }}
                >
                    닫기
                </Button>
            </>
        );
    };
    return <Modal title="위원회 담당자" onClose={onClose} width="w-[700px]" content={<Content />} bottom={<Bottom />} />;
}
