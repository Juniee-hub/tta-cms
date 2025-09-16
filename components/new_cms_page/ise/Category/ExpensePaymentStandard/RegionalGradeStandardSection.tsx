import SubTitle from '@/components/ui/new-cms/SubTitle';
import Button from '@/components/ui/new-cms/Button';

const countryAmountsByGrade = {
    가: {
        asia: [
            { country: '대한민국', amount: 0 },
            { country: '동경', amount: 800000 },
            { country: '홍콩', amount: 800000 },
            { country: '싱가포르', amount: 1000000 },
        ],
        southAmerica: [
            { country: '로스앤젤레스', amount: 3000000 },
            { country: '샌프란시스코', amount: 2700000 },
            { country: '워싱턴', amount: 2700000 },
            { country: '뉴욕', amount: 2700000 },
        ],
        europe: [
            { country: '런던', amount: 2500000 },
            { country: '파리', amount: 2500000 },
            { country: '모스크바', amount: 800000 },
            { country: '제네바', amount: 2500000 },
        ],
    },
    나: {
        asia: [
            { country: '카자흐스탄', amount: 800000 },
            { country: '사우디', amount: 2000000 },
            { country: '대만', amount: 800000 },
            { country: '상하이', amount: 800000 },
            { country: '우즈베키스탄', amount: 800000 },
            { country: '오스트레일리아', amount: 2000000 },
            { country: '사이판', amount: 800000 },
            { country: '파푸아뉴기니', amount: 2500000 },
            { country: '방콕', amount: 800000 },
            { country: '인도', amount: 2000000 },
            { country: '일본', amount: 700000 },
            { country: '베이징(북경)', amount: 800000 },
            { country: '뉴질랜드', amount: 2000000 },
            { country: '하와이', amount: 2700000 },
            { country: '괌', amount: 2700000 },
        ],
        southAmerica: [
            { country: '멕시코', amount: 2500000 },
            { country: '브라질', amount: 3500000 },
            { country: '세인트키츠네비스', amount: 0 },
            { country: '아르헨티나', amount: 3000000 },
            { country: '엔터가 바부다', amount: 3000000 },
            { country: '미국', amount: 2700000 },
            { country: '자메이카', amount: 4000000 },
            { country: '캐나다', amount: 2500000 },
        ],
        europe: [
            { country: '노르웨이', amount: 2500000 },
            { country: '댐마크', amount: 1700000 },
            { country: '러시아', amount: 1500000 },
            { country: '쿠마니아', amount: 2500000 },
            { country: '룩셈부르크', amount: 2500000 },
            { country: '스위스', amount: 2500000 },
            { country: '스페인', amount: 2500000 },
            { country: '아일랜드', amount: 2900000 },
            { country: '영국', amount: 2500000 },
            { country: '우크라이나', amount: 2500000 },
            { country: '체코', amount: 2500000 },
            { country: '핀란드', amount: 2500000 },
            { country: '헝가리', amount: 2500000 },
            { country: '그리스', amount: 2500000 },
            { country: '포르투갈', amount: 2500000 },
            { country: '폴란드', amount: 2500000 },
        ],
        middleEast: [
            { country: '남아프리카공화국', amount: 4000000 },
            { country: '수단', amount: 4000000 },
            { country: '아랍에미리트', amount: 1800000 },
            { country: '우간다', amount: 4000000 },
            { country: '코트디부와르', amount: 4000000 },
            { country: '쿠웨이트', amount: 4000000 },
            { country: '리비아', amount: 4000000 },
            { country: '바레인', amount: 4000000 },
            { country: '이스라엘', amount: 4000000 },
            { country: '이집트', amount: 4000000 },
            { country: '카타르', amount: 4000000 },
            { country: '에디오피아', amount: 4000000 },
            { country: '남수단', amount: 4000000 },
            { country: '세이쉘', amount: 4000000 },
            { country: '앙골라', amount: 4000000 },
            { country: '말리', amount: 4000000 },
        ],
    },
};

const columns = [
    { key: 'label', label: '', width: 'w-[210px]' },
    { key: 'grade', label: '지역별 등급', width: 'w-[270px]' },
    { key: 'asia', label: '아시아주, 대양주', width: 'flex-[1_0_0]' },
    { key: 'southAmerica', label: '남북 아메리카주', width: 'flex-[1_0_0]' },
    { key: 'europe', label: '유럽주', width: 'flex-[1_0_0]' },
    { key: 'middleEast', label: '중동, 아프리카 주', width: 'flex-[1_0_0]' },
];

const RegionalGradeStandardSection = () => {
    return (
        <section>
            <SubTitle>3. 체제비 지역별 등급 기준</SubTitle>
            <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                <table className="table-fixed">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column.key} className={`${column.width} h-12 place-content-center border-b border-[#CDD1D0] bg-[#ECF2FE] text-[15px] text-[#052561]`}>
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td rowSpan={2} className="w-[210px] place-content-center border-b border-[#CDD1D0] bg-[#D8E5FD] text-[15px] font-bold">
                                체제비 지급 기준
                            </td>

                            <td className="bg-[#ECF2FE] text-center font-bold">가</td>
                            {columns
                                .filter(({ key }) => ['asia', 'southAmerica', 'europe', 'middleEast'].includes(key))
                                .map(({ key, width }) => (
                                    <td key={key} className={`${width} text-start align-top`}>
                                        {countryAmountsByGrade['가'][key]?.map((item) => (
                                            <div key={item.country} className="flex h-12 items-center justify-between">
                                                <p>
                                                    {item.country}({item.amount.toLocaleString()})
                                                </p>
                                                <p className="cursor-pointer text-[#0B50D0] underline">수정</p>
                                            </div>
                                        ))}
                                    </td>
                                ))}
                        </tr>

                        <tr>
                            <td className="bg-[#ECF2FE] text-center font-bold">나</td>
                            {columns
                                .filter(({ key }) => ['asia', 'southAmerica', 'europe', 'middleEast'].includes(key))
                                .map(({ key, width }) => (
                                    <td key={key} className={`${width} text-start align-top`}>
                                        {countryAmountsByGrade['나'][key]?.map((item) => (
                                            <div key={item.country} className="flex h-12 items-center justify-between">
                                                <p>
                                                    {item.country}({item.amount.toLocaleString()})
                                                </p>
                                                <p className="cursor-pointer text-[#0B50D0] underline">수정</p>
                                            </div>
                                        ))}
                                    </td>
                                ))}
                        </tr>
                    </tbody>
                </table>
            </div>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" className="mt-4 place-self-end">
                추가
            </Button>
        </section>
    );
};

export default RegionalGradeStandardSection;
