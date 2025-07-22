import { TableRowDataType } from './TableSection';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    data: TableRowDataType;
    onClose: () => void;
}

const keyMappingData = {
    name: '위원명',
    affiliation: '소속',
    department: '부서',
    position: '직책',
    expertise: '전문분야',
    career: '경력',
    phone: '전화번호',
    email: '이메일',
};

const CommitteeMemberManagementModalContent = ({ data, onClose }: Props) => {
    const { name, affiliation, department, position, expertise, career, phone, email } = data;
    const modalData = Object.entries({ name, affiliation, department, position, expertise, career, phone, email }).map(([key, value]) => ({
        label: keyMappingData[key as keyof typeof keyMappingData],
        value: String(value),
    }));
    const handleState = () => {
        const confirmed = confirm('사용중지 하시겠습니까?');

        if (!confirmed) return;

        // TODO: 사용중지 api 로직 추가
        onClose();
    };

    return (
        <>
            <div className=" border-t border-[#052561]" />
            {modalData.map(({ label, value }) => (
                <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]" key={label}>
                    <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{label}</h3>
                    <p className="flex-[1_0_0] font-medium">{String(value)}</p>
                </div>
            ))}
            <div className="flex justify-center gap-[10px] pt-6">
                <Button width="w-[108px]" fontWeight="bold" variant="red" onClick={handleState}>
                    사용중지
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </>
    );
};

export default CommitteeMemberManagementModalContent;
