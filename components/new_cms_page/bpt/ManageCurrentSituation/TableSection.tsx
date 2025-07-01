import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import ButtonA from '@/components/new_cms/bpt/button/ButtonA';
import TableHeaderCell from '@/components/new_cms/bpt/table/tableA/TableHeaderCell';
import TableRowCell from '@/components/new_cms/bpt/table/tableA/TableRowCell';
import Modal from '@/components/new_cms/bpt/modal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';

const mockDataParticipationData = [
    {
        title: '정회원',
        values: [
            { label: '완납', value: 10 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
    {
        title: '준회원',
        values: [
            { label: '완납', value: 10 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
    {
        title: '협력회원',
        values: [
            { label: '완납', value: 10 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
    {
        title: '계',
        values: [
            { label: '완납', value: 10 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
];
const mockDataCompanyClassification = [
    {
        title: `통신사업자`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `일반업체`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `협회 및 조합`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `연구소`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `방송사`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `외국업체`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `기타`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `계`,
        values: [{ label: `계`, value: 0 }],
    },
];
const mockDataActivityStatus = [
    {
        title: `납입유예`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `투표권 상실`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `자격 정지`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `계`,
        values: [{ label: `계`, value: 0 }],
    },
];

const TableSection = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const onOpenModal = () => {
        console.log(`openModal`);
        setIsModalOpen(true);
    };

    const onCloseModal = () => {
        setIsModalOpen(false);
    };

    const router = useRouter();
    const onMoveList = () => {
        router.push('/bpt/manage/current-situation/list');
    };
    const onSaveExcel = () => {
        /* TODO: 추후 엑셀 저장 기능 추가  */
    };
    return (
        <>
            <div>
                <div>
                    <TableTitle title="참가 구분별">
                        <ButtonA text="엑셀 저장" icon={<img src="/assets/icon/EXCEL.svg" alt="excel" />} onClick={onSaveExcel} />
                    </TableTitle>
                    <div className="flex items-center gap-3.5 self-stretch">
                        {mockDataParticipationData.map((row, idx) => (
                            <table key={row.title + idx} className="w-full table-fixed">
                                <thead>
                                    <tr>
                                        <TableHeaderCell width="w-[384.5px]" colSpan={3}>
                                            {row.title}
                                        </TableHeaderCell>
                                    </tr>
                                    <tr className="border-b border-l border-[#e6e8ea]">
                                        {row.values.map((cell) => (
                                            <TableRowCell key={cell.label} width="w-[128px]" type="text" text={cell.label} />
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + '개사'} width="w-[auto]" type="link" link={`${cell.value}개사`} onClick={onMoveList} />
                                        ))}
                                    </tr>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + 'icon'} width="w-[auto]" type="icon" icon={<img src="/assets/icon/MAIL.svg" alt="message" />} onClick={onOpenModal} />
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        ))}
                    </div>
                </div>
                <div>
                    <TableTitle title="업체구분별" />
                    <div className="flex items-center gap-3.5 self-stretch">
                        {mockDataCompanyClassification.map((row, idx) => (
                            <table key={row.title + idx} className="w-full table-fixed">
                                <thead>
                                    <tr>
                                        <TableHeaderCell width="w-[185.25px]" colSpan={1}>
                                            {row.title}
                                        </TableHeaderCell>
                                    </tr>
                                    <tr className="border-b border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.label + idx} width="w-[128px]" type="text" text={cell.label} />
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + '개사'} width="w-[auto]" type="link" link={`${cell.value}개사`} onClick={onMoveList} />
                                        ))}
                                    </tr>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + 'icon'} width="w-[auto]" type="icon" icon={<img src="/assets/icon/MAIL.svg" alt="message" />} onClick={onOpenModal} />
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        ))}
                    </div>
                </div>
                <div>
                    <TableTitle title="활동 현황별" />
                    <div className="flex items-center gap-3.5 self-stretch">
                        {mockDataActivityStatus.map((row, idx) => (
                            <table key={row.title + idx} className="w-[auto]">
                                <thead>
                                    <tr>
                                        <TableHeaderCell width="w-[175.25px]" colSpan={1}>
                                            {row.title}
                                        </TableHeaderCell>
                                    </tr>
                                    <tr className="border-b border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.label + idx} width="w-[128px]" type="text" text={cell.label} />
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + '개사'} width="w-[auto]" type="link" link={`${cell.value}개사`} onClick={onMoveList} />
                                        ))}
                                    </tr>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + 'icon'} width="w-[auto]" type="icon" icon={<img src="/assets/icon/MAIL.svg" alt="message" />} onClick={onOpenModal} />
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        ))}
                    </div>
                </div>
            </div>
            {isModalOpen && (
                <Modal width="w-[1268px]" onClose={onCloseModal} title={'메일발송'}>
                    <EmailModal onGoBack={onCloseModal} />
                </Modal>
            )}
        </>
    );
};

export default TableSection;
