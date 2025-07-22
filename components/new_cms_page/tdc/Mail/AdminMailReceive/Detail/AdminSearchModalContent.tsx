import { Dispatch, SetStateAction } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setAdminInfo: Dispatch<SetStateAction<{ name: string; id: string; email: string; phone: string }>>;
}

const baseMockData = {
    name: '이름',
    email: '이메일',
};

const mockData = Array.from({ length: 5 }, () => ({
    ...baseMockData,
}));

const keyMappingData = {
    name: '이름',
    email: '이메일',
};

const AdminSearchModalContent = ({ isOpen, onClose, setAdminInfo }: Props) => {
    const onInfoClick = (key: string, value: string) => {
        setAdminInfo((prev) => ({ ...prev, [key]: value }));
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="관리자 검색">
            <section className="flex flex-col gap-2 bg-[#ECF2FE] p-[16px_10px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex w-[850px] items-center ">
                    <Input name="title" className="w-[360px]" placeholder="검색어를 입력하세요." />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={() => {}}>
                        검색
                    </Button>
                </div>
            </section>

            <section className="mt-6 grid w-full grid-cols-2 flex-col flex-wrap border-t border-[#052561]">
                {mockData.map((data, index) =>
                    Object.entries(data).map(([key, value]) => (
                        <div
                            className="flex h-12 cursor-pointer border-b border-[#CDD1D0] *:px-6 *:py-[10px]"
                            key={index}
                            onClick={() => {
                                setAdminInfo((prev) => ({
                                    ...prev,
                                    ...data,
                                }));
                                onClose();
                            }}
                        >
                            <h3 className="w-[180px] bg-[#ECF2FE] text-center font-semibold text-[#052561]">{keyMappingData[key as keyof typeof keyMappingData]}</h3>

                            <p className="w-full text-ellipsis font-medium">{String(value)}</p>
                        </div>
                    ))
                )}
            </section>

            <section className="mt-6 flex justify-center">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default AdminSearchModalContent;
