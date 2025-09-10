import { useState } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
const TITLE = `표준채택`;
export default function StandardAdoptTableSection() {
    const [num, setNum] = useState('선택');
    function handleMakeDropDownItems() {
        let arr: number[] = [];
        for (let i = 0; i <= 124; i++) {
            arr.push(i);
        }
        return arr;
    }
    const NUM_DROPDOWN_ITEMS = handleMakeDropDownItems();
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const TABLE_DATA = [
        {
            title: { width: `w-[210px]`, title: `회의차수`, className: `font-semibold` },
            content: <Dropdown label={labelHandler('선택', num)} items={NUM_DROPDOWN_ITEMS} currentValue={num} onChangeValue={(value) => setNum(value)} className="max-w-[200px]" />,
        },
    ];
    return (
        <section>
            <SectionTitle className="text-[17px] font-bold">{TITLE}</SectionTitle>
            <TitleLeftTable data={TABLE_DATA} variant="gray" />
        </section>
    );
}
