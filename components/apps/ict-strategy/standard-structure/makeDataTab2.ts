import { useApiPortals } from '@/services/icts';
import { DataModelsResponse } from '@/types/icts/types';
import { upperCase } from 'lodash';
import { useEffect, useState } from 'react';

export type ManageData = {
    modelId: number;
    techDivId: number;
    techDivName: string;
    fileName: string;
    filePath: string;
    csvUpdatedDate: string;
    iconName: string;
    iconPath: string;
    displayOrder: number;
    color: string;
    activeFlag: string;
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

// export const makeData = async (rowCount: number = 10): Promise<ManageData[]> => {
//     const { getModels } = useApiPortals();

//     try {
//         const response = await getModels(
//             {upCodeId: 112}
//         );

//         const data: ManageData[] = Array.from({ length: rowCount }, () => ({

//             modelId: response.modelId,
//             techDivId: response.techDivId,
//             techDivName: response.techDivName || '',
//             fileName: response.fileName,
//             filePath: response.filePath,
//             csvUpdatedDate: response.csvUpdatedDate,
//             iconName: response.iconName,
//             iconPath: response.iconPath,
//             displayOrder: response.displayOrder,
//             color: response.color,
//             activeFlag: response.activeFlag,

//         }));

//         return data;
//     } catch (error) {
//         console.error('Error fetching data models:', error);
//         return [];
//     }
// };

export const useDateTable = (rowCount: number = 10) => {
    const [data, setData] = useState<ManageData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const { getModels } = useApiPortals();

    useEffect(() => {
        const loadData = async () => {
            try {
                // Explicitly type the response as an array
                const response = (await getModels({upCodeId: 112})) as unknown as DataModelsResponse[];

                // Map API response to ManageData format
                const formattedData: ManageData[] = response
                    // .filter((item) => item.activeFlag === 'Y' && item.techDivName)
                    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
                    .map((item) => ({
                        modelId: item.modelId,
                        techDivId: item.techDivId,
                        techDivName: item.techDivName || '',
                        fileName: item.fileName,
                        filePath: item.filePath || '',
                        csvUpdatedDate: item.csvUpdatedDate.split("T")[0],
                        iconName: item.iconName,
                        iconPath: item.iconPath || '',
                        displayOrder: item.displayOrder,
                        color: item.color,
                        activeFlag: item.activeFlag,
                        actions: true,
                    }));

                setData(formattedData);
            } catch (err) {
                console.error('Error in useInitialData:', err);
                setError(err instanceof Error ? err : new Error('Failed to load data'));
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return { data, loading, error };
};

export { useDateTable as data };

// Example data export
// export const data = makeData(10); // Default to 10 rows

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


            // field: response.techDivName || '',
            // dataName: response.fileName || '',
            // registerDate: response.updatedDate || '',
            // icon: response.iconName || '',
            // color: response.color || '',
            // display: response.activeFlag === 'Y',
            // actions: true,