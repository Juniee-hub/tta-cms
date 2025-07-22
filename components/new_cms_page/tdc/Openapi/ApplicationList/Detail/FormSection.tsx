import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import DetailTableLayout from '@/components/new_cms/common/table/DetailTableLayout';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Textarea from '@/components/new_cms/common/form/Textarea';

const mockData = {
    state: '대기',
    name: '작성된 이름이 노출됩니다.',
    user_id: '작성된 아이디명이 노출됩니다.',
    email: '작성된 이메일이 노출됩니다.',
    usage: '작성된 활용 용도 내용이 노출됩니다.',
    purpose: '작성된 활용 목적 내용이 노출됩니다.',
    target: '작성된 적용 대상 내용이 노출됩니다.',
    apply_date: '작성된 적용 시기 내용이 노출됩니다.',
    server_ip: '000.000.00',
};

type RowType = {
    label: string;
    height?: string;
};

const rows: Record<keyof typeof mockData, RowType> = {
    state: { label: '신청 상태' },
    name: { label: '이름' },
    user_id: { label: '아이디' },
    email: { label: '이메일' },
    usage: { label: '활용 용도' },
    purpose: { label: '활용 목적' },
    target: { label: '적용 대상' },
    apply_date: { label: '적용 시기' },
    server_ip: { label: '서버 IP' },
};

const PlanSubField = ({ title, description, hasBorder = false }: { title: string; description: string; hasBorder?: boolean }) => {
    return (
        <FormSubField hasBorder={hasBorder}>
            <h3 className="h-11 w-[350px] content-center bg-[#F4F5F6] p-[10px_24px] font-semibold text-[#052561]">{title}</h3>
            <p>{description}</p>
        </FormSubField>
    );
};

const FormSection = ({ currentState }: { currentState: string }) => {
    return (
        <DetailTableLayout>
            <FormField label="신청 상태">대기</FormField>
            <FormField label="기관 / 업체명">기관 / 업체명</FormField>
            <FormField label="사업장 주소">사업장 주소</FormField>
            <FormField label="설립일">설립일</FormField>
            <FormField label="홈페이지 주소">홈페이지 주소</FormField>
            <FormField label="업종 / 형태">업종 / 형태</FormField>
            <FormField label="활용 용도">웹사이트</FormField>
            <FormField label="활용 목적">해당 API를 사용하여 자사 서비스에서 검색 기능 향상을 위해 사용 될 계획</FormField>
            <FormField label="활용 계획" isRequired>
                <div className="flex w-full flex-col gap-2">
                    <PlanSubField title="사업명 (또는 서비스/제품명)" description="사업명" hasBorder />
                    <PlanSubField title="사업 (또는 서비스/제품) 설명" description="사업 설명" hasBorder />
                    <PlanSubField title="용어사전 컨텐츠 활용 내용" description="용어사전 컨텐츠 활용 내용" hasBorder />
                    <PlanSubField title="사업 시작일, 서비스(제품) 개발이나 출시 일정 등" description="사업 시작일, 출시 일정 등" />
                </div>
            </FormField>
            <FormField label="신청자(성명 / 직위)">성명 / 직위</FormField>
            <FormField label="부서명">부서명</FormField>
            <FormField label="전화(핸드폰)">010-000-0000</FormField>
            <FormField label="서버IP정보" isRequired>
                <div className="flex w-full flex-col gap-2 *:h-16">
                    <FormSubField hasBorder>192.168.x.x</FormSubField>
                    <FormSubField>192.168.x.x</FormSubField>
                </div>
            </FormField>
            <FormField label="붙임파일">
                <FilePicker name="file" hasPickerButton={false} selectedFiles={[]} />
            </FormField>
            {currentState === '반려' && (
                <FormField label="반려 사유">
                    <Textarea className="h-52" />
                </FormField>
            )}
        </DetailTableLayout>
    );
};

export default FormSection;
