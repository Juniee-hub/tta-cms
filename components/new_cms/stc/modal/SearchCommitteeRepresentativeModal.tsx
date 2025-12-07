'use client';
import React, { SetStateAction, useState } from 'react';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table';
import Input from '@/components/ui/new-cms/Input';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    targetKey: string | null;
    onClose: React.Dispatch<SetStateAction<boolean>>;
    onSelect: (representative: string) => void;
}

interface MemberData {
    rn?: number;
    totalCnt?: number;
    peCode: string;
    perKorName: string;
    comKorName: string;
    dept: string;
    position: string;
    tel: string | null;
    address: string;
    email: string;
    note: string | null;
    pk?: string;
}

export default function SearchCommitteeRepresentativeModal({ onClose, onSelect }: Props) {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [searchValue, setSearchValue] = useState('');

    const pageSize = 10;

    const {
        data: members = [],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['committee', 'memberSearch', pageSize, currentPage, searchKeyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl/desc/print/memberSearch`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                searchKeyword: searchKeyword || undefined,
            });

            return response.data.body;
        },
        select: (data) => {
            const list = data?.list || [];
            return list.map((item: any) => ({
                ...item,
                clickableBlue: {
                    text: item.perKorName || item.name || '',
                    onClick: () => {
                        onSelect(item.perKorName || item.name || '');
                    },
                },
                직책: item.position || item.dept || '',
                'E-mail': item.email || '',
                연락처: item.tel || '',
                id: item.pk || item.peCode || item.id,
            }));
        },
    });

    const columns = [
        { key: 'clickableBlue', label: '성명', width: 'w-[120px]', className: `text-center` },
        { key: '직책', label: '직책', width: 'w-[160px]', className: `text-center` },
        { key: 'E-mail', label: 'E-mail', width: 'w-[190px]', className: `text-center` },
        { key: '연락처', label: '연락처', width: 'w-[190px]', className: `text-center` },
    ];

    const handleSubmit = () => {
        setCurrentPage(1);
        setSearchKeyword(searchValue);
        refetch();
    };

    const Content = () => {
        if (isLoading) {
            return <LoadingDialog isLoading={true} />;
        }

        return (
            <div className="flex flex-col gap-[24px]">
                <div className="flex items-center gap-[12px] self-stretch bg-[#ecf2fe] px-[34px] py-4">
                    <div className="flex h-[44px] w-full items-center gap-2.5">
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            placeholder="검색어를 입력해주세요."
                            className="flex w-[342px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    handleSubmit();
                                }
                            }}
                        />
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
                        {members.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                    검색 결과가 없습니다.
                                </td>
                            </tr>
                        ) : (
                            members.map((data, idx) => {
                                return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                            })
                        )}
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
