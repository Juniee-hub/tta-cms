import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    children: React.ReactNode;
}
const mockReleases = ['Release15', 'Release16', 'Release17', 'Release18', 'Release50'];

const FormSection = ({ children }: Props) => {
    const radioBoxData = ['노출', '미노출'];
    const [visibility, setVisibility] = useState<string>('');
    const [releases, setReleases] = useState<string[]>(['선택']);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const actions = {
        addRelease: () => {
            setReleases([...releases, '선택']);
        },
        deleteRelease: (index: number) => {
            setReleases(releases.filter((_, i) => i !== index));
        },
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="사용 여부">
                <RadioBox name="visibility" datas={radioBoxData} checkedValue={visibility} onChange={(e) => setVisibility(e.target.value)} />
            </FormField>

            <FormField label="카테고리명">
                <Input name="categoryName" placeholder="카테고리 입력란입니다." />
            </FormField>

            <FormField label="Release 선택">
                <div className="flex w-full flex-col gap-3">
                    {releases.map((release, index) => (
                        <FormSubField hasBorder={index !== releases.length - 1} key={index}>
                            <Dropdown
                                width="w-[520px]"
                                label={release}
                                items={mockReleases}
                                currentValue={release}
                                onChangeValue={(e) => setReleases(releases.map((release, dropdownIndex) => (index === dropdownIndex ? e : release)))}
                            />
                            {index === 0 ? (
                                <Button width="w-[86px]" variant="navy" onClick={actions.addRelease}>
                                    추가
                                </Button>
                            ) : (
                                <Button width="w-[86px]" variant="red" onClick={() => actions.deleteRelease(index)}>
                                    삭제
                                </Button>
                            )}
                        </FormSubField>
                    ))}
                </div>
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
