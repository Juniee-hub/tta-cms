import { TableRowDataType } from './TableSection';
import FormFile from '@/components/new_cms/common/form/FormFile';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    data: TableRowDataType;
    onClose: () => void;
}

const keyMappingData = {
    peCode: 'POE CODE',
    adminId: '아이디',
    name: '이름',
    comCode: 'COM CODE',
    email: '이메일',
    affiliation: '소속',
    department: '부서',
    position: '직위',
    lastLoginDate: '최근 접속일',
    historyCheck: '이력조회',
    BusinessRegistrationNumber: '사업자 등록번호',
    state: '상태',
};

const ApprovalModalContent = ({ data, onClose }: Props) => {
    const { id, ...rest } = data;
    const modalData = Object.entries(rest).map(([key, value]) => ({
        label: keyMappingData[key as keyof typeof keyMappingData],
        value: String(value),
    }));
    return (
        <>
            <div className=" border-t border-[#052561]" />
            {modalData.map(({ label, value }) => (
                <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]" key={label}>
                    <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{label}</h3>
                    <p className="flex-[1_0_0] font-medium">{String(value)}</p>
                </div>
            ))}
            <div className=" mt-5 border-t border-[#052561]" />
            <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]">
                <h3 className="w-[180px] place-content-center bg-[#F4F5F6] font-semibold">첨부파일</h3>
                <FormFile name="file" hasDiscription={false} isDisabled />
            </div>
            <div className="flex justify-center pt-6">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </>
    );
};

export default ApprovalModalContent;
