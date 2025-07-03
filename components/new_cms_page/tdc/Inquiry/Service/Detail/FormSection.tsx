interface Props {
    children: React.ReactNode;
}

const mockData = {
    title: '작성된 제목이 노출됩니다.',
    name: '작성된 이름이 노출됩니다.',
    email: '작성된 이메일이 노출됩니다.',
    affiliation: '작성된 소속이 노출됩니다.',
    phone: '작성된 전화번호가 노출됩니다.',
    content: '작성된 문의 내용이 노출됩니다.',
};

type RowType = {
    label: string;
    height?: string;
};

const rows: Record<keyof typeof mockData, RowType> = {
    title: { label: '제목' },
    name: { label: '이름' },
    email: { label: '이메일' },
    affiliation: { label: '소속' },
    phone: { label: '전화번호' },
    content: { label: '문의 내용', height: 'h-[120px]' },
};

const FormSection = ({ children }: Props) => {
    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
            <section className="flex w-full flex-col">
                {Object.entries(rows).map(([key, { label, height }]) => (
                    <div key={key} className={`flex items-center border-b border-[#CDD1D0] *:pl-6`}>
                        <h3 className={`${height ?? 'h-16'} w-[210px] content-center bg-[#ECF2FE] font-semibold`}>{label}</h3>
                        <p className="flex flex-1">{mockData[key as keyof typeof mockData]}</p>
                    </div>
                ))}
            </section>
            {children}
        </form>
    );
};

export default FormSection;
