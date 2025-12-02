import { Dispatch, SetStateAction, useState } from 'react';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';
import { InfoDataType } from './BasicInfoFormSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

const columns = {
    default: [
        { key: 'country', label: '국가', width: 'w-[180px]' },
        { key: 'affiliation', label: '소속', width: 'w-[203px]' },
        { key: 'convenerName', label: '컨비너이름', width: 'w-[213px]' },
        { key: 'termStartDate', label: '임기일', width: 'w-[390px]' },
        { key: 'registerDate', label: '등록일', width: 'w-[311px]' },
        { key: 'active', label: '활성화', width: 'flex-[1_0_0]' },
    ],
    viceSecretary: [
        { key: 'country', label: '국가', width: 'w-[180px]' },
        { key: 'affiliation', label: '소속', width: 'w-[350px]' },
        { key: 'convenerName', label: '컨비너이름', width: 'w-[350px]' },
        { key: 'registerDate', label: '등록일', width: 'w-[420px]' },
        { key: 'active', label: '활성화', width: 'flex-[1_0_0]' },
    ],
};

const setDatas = {
    default: {
        country: '선택',
        affiliation: '선택',
        convenerName: '',
        active: '선택',
    },
    viceSecretary: {
        country: '선택',
        affiliation: '선택',
        convenerName: '',
        active: '선택',
    },
};

interface Props {
    type?: 'default' | 'viceSecretary';
    label: string;
    infoDatas: Array<InfoDataType>;
    setInfoDatas: Dispatch<SetStateAction<Array<InfoDataType>>>;
}

const InfoSection = ({ infoDatas, setInfoDatas, label, type = 'default' }: Props) => {
    const [nextId, setNextId] = useState(() => (infoDatas.length > 0 ? Math.max(...infoDatas.map((item) => item.id)) + 1 : 1));

    const columnRender = (key: string, i: number) => {
        const target = infoDatas[i].id;
        switch (key) {
            case 'country':
                return (
                    <Dropdown
                        label={infoDatas[i].country}
                        items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                        currentValue={infoDatas[i].country}
                        onChangeValue={(value) => handleChange('country', value, target)}
                        width="w-full"
                    />
                );
            case 'affiliation':
                return (
                    <Dropdown
                        label={infoDatas[i].affiliation}
                        items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                        currentValue={infoDatas[i].affiliation}
                        onChangeValue={(value) => handleChange('affiliation', value, target)}
                        width="w-full"
                    />
                );
            case 'convenerName':
                return <Input name="convenerName" placeholder="성명 입력란입니다." onChange={(e) => handleChange('convenerName', e.target.value, target)} />;
            case 'registerDate':
                // 등록일이 없으면 오늘 날짜로 표시
                const registerDate = infoDatas[i].registerDate || new Date().toISOString().split('T')[0].replace(/-/g, '.');
                return <div className="place-content-center text-center text-[15px] font-normal text-[#131416]">{registerDate}</div>;
            case 'active':
                return (
                    <div className="flex items-center gap-[10px]">
                        <Dropdown
                            label={infoDatas[i].active}
                            items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                            currentValue={infoDatas[i].active}
                            onChangeValue={(value) => handleChange('active', value, target)}
                            width="w-full"
                        />
                        <Button width="w-[100px]" fontWeight="bold" variant="red" onClick={() => actions.delete(target)}>
                            삭제
                        </Button>
                    </div>
                );
            case 'termStartDate':
                return (
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar name="termStartDate" defaultValue={infoDatas[i].termStartDate} onChange={(value) => handleChange('termStartDate', value.toISOString(), target)} />
                        ~
                        <FormInputCalendar name="termEndDate" defaultValue={infoDatas[i].termEndDate} onChange={(value) => handleChange('termEndDate', value.toISOString(), target)} />
                    </div>
                );
        }
    };

    const handleChange = (key: string, value: string, target: number) => {
        setInfoDatas((prev) => prev.map((item) => (item.id === target ? { ...item, [key]: value } : item)));
    };

    const actions = {
        add: () => {
            // 오늘 날짜를 등록일로 설정
            const today = new Date().toISOString().split('T')[0].replace(/-/g, '.');
            const newData = type === 'default'
                ? { ...setDatas.default, id: nextId, registerDate: today }
                : { ...setDatas.viceSecretary, id: nextId, registerDate: today };
            setInfoDatas((prev) => [...prev, newData]);
            setNextId(nextId + 1);
        },
        delete: (target: number) => {
            if (infoDatas.length === 1) return;
            setInfoDatas((prev) => prev.filter((item) => item.id !== target));
        },
    };

    return (
        <section className="mt-6 flex flex-col gap-[10px] self-stretch">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{label}</h3>
                <Button width="w-[84px]" fontWeight="bold" variant="navy" onClick={actions.add}>
                    추가
                </Button>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561]">
                    <tr>
                        {columns[type].map((column) => (
                            <th key={column.key} className={`${column.width} border-r border-[#E6E8EA] bg-[#F4F5F6] text-[15px] font-semibold text-[#131416] last:border-r-0`}>
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {infoDatas.map((_, i) => (
                        <tr key={infoDatas[i].id} className="h-16 border-b border-[#E6E8EA]">
                            {columns[type].map((column) => (
                                <td key={column.key} className="border-r border-[#E6E8EA] text-[15px] font-normal *:h-11 last:border-r-0">
                                    {columnRender(column.key, i)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default InfoSection;
