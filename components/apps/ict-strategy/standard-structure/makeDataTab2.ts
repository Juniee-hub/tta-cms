export type ManageData = {
    field: string;
    dataName: string;
    registerDate: string;
    icon: string;
    color: string;
    display: boolean;
    actions: boolean;
};

export interface TableDataType {
    id: number;
    no: string;
    field: string;
    lv1: string;
    lv2: string;
    lv3: string;
    lv4: string;
    lv5: string;
    lv6: string;
    type: string;
    version: string;
    page: string;
    techName: string;
    techName2: string;
    focusItem: string;
}

export const makeData = (rowCount: number = 10): ManageData[] => {
    const field = ['인공지능', '데이터', '이동통신', '차세대보안', '디지털콘텐츠', '양자정보통신'];
    const dataName = ['인공지능_231013_csv', '인공지능_231013_csv', '인공지능_231013_csv', '인공지능_231013_csv', '인공지능_231013_csv', '인공지능_231013_csv'];
    const registerDate = ['2023-10-13', '2023-10-13', '2023-10-13', '2023-10-13', '2023-10-13', '2023-10-13'];
    const icon = ['AI.png', 'Data1.png', 'data2.png', 'data3.png', 'data4.png', 'data5.png'];
    const color = ['red', 'green', 'green', 'green', 'green', 'yellow'];

    const randomElement = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    const data: ManageData[] = Array.from({ length: rowCount }, () => ({
        field: randomElement(field),
        dataName: randomElement(dataName),
        registerDate: randomElement(registerDate),
        icon: randomElement(icon),
        color: randomElement(color),
        display: true,
        actions: true,
    }));

    return data;
};

// Example data export
export const data = makeData(10); // Default to 10 rows

export const tableData = [
    {
        id: 1,
        no: '1',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '후각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '로드맵',
        version: 'Ver.2024',
        page: '20 ~ 25',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '-',
    },
    {
        id: 2,
        no: '2',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '후각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2025',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1, 항목명 2',
    },
    {
        id: 3,
        no: '3',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '후각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2026',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1',
    },
    {
        id: 4,
        no: '4',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '후각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2027',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1, 항목명 2',
    },
    {
        id: 5,
        no: '5',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '미각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '로드맵',
        version: 'Ver.2024',
        page: '20 ~ 25',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '-',
    },
    {
        id: 6,
        no: '6',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '미각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2025',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1, 항목명 2, 항목명 3',
    },
    {
        id: 7,
        no: '7',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '미각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2026',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1',
    },
    {
        id: 8,
        no: '8',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '미각지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2027',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1, 항목명 2, 항목명 3, 항목명 4',
    },
    {
        id: 9,
        no: '9',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '뇌인지지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '로드맵',
        version: 'Ver.2024',
        page: '20 ~ 25',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '-',
    },
    {
        id: 10,
        no: '10',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '뇌인지지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2025',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1',
    },
    {
        id: 11,
        no: '11',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '뇌인지지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2026',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1',
    },
    {
        id: 12,
        no: '12',
        field: '인공지능',
        lv1: '인공지능 기반',
        lv2: '인지',
        lv3: '뇌인지지능',
        lv4: '-',
        lv5: '-',
        lv6: '-',
        type: '전략맵',
        version: 'Ver.2027',
        page: '21 ~ 30',
        techName: '기술명 1',
        techName2: '기술명 2',
        focusItem: '항목명 1',
    },
];
