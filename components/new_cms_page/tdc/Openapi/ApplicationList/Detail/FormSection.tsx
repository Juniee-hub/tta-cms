import FormField from '@/components/new_cms/common/form/FormField';
import Textarea from '@/components/ui/new-cms/Textarea';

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

const FormSection = ({ currentState }: { currentState: string }) => {
    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
            <section className="flex w-full flex-col">
                {Object.entries(rows).map(([key, { label, height }]) => (
                    <div key={key} className={`flex items-center border-b border-[#CDD1D0] *:pl-6`}>
                        <h3 className={`${height ?? 'h-16'} w-[210px] content-center bg-[#ECF2FE] font-semibold`}>{label}</h3>
                        <p className="flex flex-1">{mockData[key as keyof typeof mockData]}</p>
                    </div>
                ))}
                {currentState === '반려' && (
                    <section className="mt-5 flex w-full flex-col border-t border-[#131416]">
                        <FormField label="반려 사유">
                            <Textarea name="reject_reason" />
                        </FormField>
                    </section>
                )}
            </section>
        </form>
    );
};

export default FormSection;
