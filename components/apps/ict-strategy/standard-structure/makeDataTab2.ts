export type ManageData = {
    field: string;
    dataName: string;
    registerDate: string;
    icon: string;
    color: string;
    display: boolean;
};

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
        display: false,
    }));

    return data;
};

// Example data export
export const data = makeData(10); // Default to 10 rows
