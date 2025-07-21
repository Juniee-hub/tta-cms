import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Button from '@/components/ui/new-cms/Button';
import FormSubField from '@/components/new_cms/common/form/FormSubField';

interface Props {
    children: React.ReactNode;
}
const DATE_CRITERIA = {
    year: [2021, 2022, 2023, 2024],
    quarter: ['Q1', 'Q2', 'Q3', 'Q4'],
};

type addDataType = {
    firstYear: string;
    firstQuarter: string;
    secondYear: string;
    secondQuarter: string;
};

const FormSection = ({ children }: Props) => {
    const visibilityData = ['노출', '미노출'];
    const [visibility, setVisibility] = useState<string>('');
    const [datas, setDatas] = useState<addDataType[]>([
        {
            firstYear: '',
            firstQuarter: '',
            secondYear: '',
            secondQuarter: '',
        },
    ]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const actions = {
        add: () => {
            setDatas([
                ...datas,
                {
                    firstYear: '',
                    firstQuarter: '',
                    secondYear: '',
                    secondQuarter: '',
                },
            ]);
        },
        delete: (index: number) => {
            setDatas(datas.filter((_, i) => i !== index));
        },
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="사용 여부">
                <RadioBox name="visibility" datas={visibilityData} checkedValue={visibility} onChange={(e) => setVisibility(e.target.value)} />
            </FormField>

            <FormField label="노출 순서">
                <Input name="order" placeholder="*숫자가 가장 적을수록 상위에 노출됩니다." />
            </FormField>

            <FormField label="제목">
                <Input name="title" placeholder="제목 입력란입니다." />
            </FormField>

            <section className="my-6 flex w-full justify-end">
                <Button width="w-[66px]" fontWeight="bold" onClick={actions.add}>
                    추가
                </Button>
            </section>

            <div className="flex w-full flex-col">
                {datas.map((data, index) => (
                    <>
                        <div className={`${index === 0 ? 'border-t border-[#052561]' : ''}`} />
                        <FormField key={index} label={`Data ${String(index + 1).padStart(2, '0')}`}>
                            <div className="flex w-full flex-col ">
                                <FormSubField hasBorder>
                                    <Input name="data" placeholder="입력란입니다." />
                                </FormSubField>
                                <div className="mt-[10px] flex w-full items-center justify-between gap-2">
                                    <div className="flex h-11 items-center gap-2">
                                        <Dropdown
                                            width="w-[200px]"
                                            label={data.firstYear === '' ? '선택' : data.firstYear}
                                            items={DATE_CRITERIA.year}
                                            currentValue={data.firstYear}
                                            onChangeValue={(e) => setDatas(datas.map((data, i) => (i === index ? { ...data, firstYear: e } : data)))}
                                        />
                                        <Dropdown
                                            width="w-[200px]"
                                            label={data.firstQuarter === '' ? '선택' : data.firstQuarter}
                                            items={DATE_CRITERIA.quarter}
                                            currentValue={data.firstQuarter}
                                            onChangeValue={(e) => setDatas(datas.map((data, i) => (i === index ? { ...data, firstQuarter: e } : data)))}
                                        />
                                        ~
                                        <Dropdown
                                            width="w-[200px]"
                                            label={data.secondYear === '' ? '선택' : data.secondYear}
                                            items={DATE_CRITERIA.year}
                                            currentValue={data.secondYear}
                                            onChangeValue={(e) => setDatas(datas.map((data, i) => (i === index ? { ...data, secondYear: e } : data)))}
                                        />
                                        <Dropdown
                                            width="w-[200px]"
                                            label={data.secondQuarter === '' ? '선택' : data.secondQuarter}
                                            items={DATE_CRITERIA.quarter}
                                            currentValue={data.secondQuarter}
                                            onChangeValue={(e) => setDatas(datas.map((data, i) => (i === index ? { ...data, secondQuarter: e } : data)))}
                                        />
                                    </div>
                                    <Button width="w-[66px]" variant="red" fontWeight="bold" onClick={() => actions.delete(index)}>
                                        삭제
                                    </Button>
                                </div>
                            </div>
                        </FormField>
                    </>
                ))}
            </div>
            {children}
        </form>
    );
};

export default FormSection;
