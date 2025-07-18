const mockData = {
    name: '작성된 이름이 노출됩니다.',
    affiliation: '작성된 소속명이 노출됩니다.',
    email: '작성된 이메일이 노출됩니다.',
    category: '작성된 분야명이 노출됩니다.',
    mainTitle: '작성된 대표 표제어가 노출됩니다.',
    koTitle: '작성된 한글 표제어가 노출됩니다.',
    hanCharacterTitle: '작성된 한자 표제어가 노출됩니다.',
    enTitle: '작성된 영어 표제어가 노출됩니다.',
    abbreviation: '작성된 약어명이 노출됩니다.',
    title: '작성된 제목명이 노출됩니다.',
    explanation: '작성된 뜻풀이/보충 해설 내용이 노출됩니다.',
    remark: '작성된 비고 내용이 노출됩니다.',
    file: '선택된 파일 없음',
};

type RowType = {
    label: string;
    height?: string;
};

const rows: Record<keyof typeof mockData, RowType> = {
    name: { label: '이름' },
    affiliation: { label: '소속' },
    email: { label: '이메일' },
    category: { label: '분야' },
    mainTitle: { label: '대표 표제어' },
    koTitle: { label: '한글 표제어' },
    hanCharacterTitle: { label: '한자 표제어' },
    enTitle: { label: '영어 표제어' },
    abbreviation: { label: '약어' },
    title: { label: '제목' },
    explanation: { label: '뜻풀이/보충 해설' },
    remark: { label: '비고' },
    file: { label: '파일첨부' },
};

const FormSection = () => {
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
        </form>
    );
};

export default FormSection;
