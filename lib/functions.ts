import dayjs from 'dayjs';
import _ from 'lodash';
import { customAlphabet } from 'nanoid';
import * as XLSX from 'xlsx';

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultAlphabet = '1234567890abcdefghijklmnop';
export const uniqId = (getInAlphabet?: string, length?: number): string => {
    const alphabet = getInAlphabet || defaultAlphabet;
    const idLength = length || 8;

    return customAlphabet(alphabet, idLength)();
};

export const validURL = (str: string): boolean => {
    const pattern = new RegExp(
        '^(https?:\\/\\/)?' + // protocol
            '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
            '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
            '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
            '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
            '(\\#[-a-z\\d_]*)?$',
        'i'
    ); // fragment locator
    return pattern.test(str);
};

export const dayToMyTimeZone = (day: string | number | Date | dayjs.Dayjs) => {
    return dayjs(day).add(9, 'h');
};

export const dayToDBTimeZone = (day: string | number | Date | dayjs.Dayjs) => {
    return dayjs(day).subtract(9, 'h');
};

// @ts-ignore
export const handleArrayValue = (data: any, { key, handleText, returnKey }): any[] => {
    const newArr: any[] = [];
    let array = [];

    if (Array.isArray(data) === false) {
        // @ts-ignore
        array[0] = { ...data };
    } else {
        // @ts-ignore
        array = data;
    }

    array.map((value) => {
        if (value[key]) {
            const newValue = handleText[value[key]];
            // @ts-ignore
            newArr.push({ ...value, ...{ [returnKey]: newValue } });
        } else {
            // @ts-ignore
            newArr.push({ ...value });
        }
    });

    return newArr;
};

export const paramsToObject = (
    entries: [string, string][]
): {
    // @ts-ignore
    [index: string];
} => {
    const result = {};
    for (const [key, value] of entries) {
        // @ts-ignore
        result[key] = value;
    }
    return result;
};

export const getRandomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const makeTelNumberHypen = (tel: string) => {
    return tel.replace(/^(\d{2,3})(\d{3,4})(\d{4})$/, `$1-$2-$3`);
};

export const onlyNumber = (value: string) => {
    const regex = /[^0-9]/g;
    return value.replace(regex, '');
};

export const birthToAge = (birth: string, decade = false) => {
    const yearCheck = parseInt(birth.substring(0, 1)) > 3 ? 19 : 20;
    const year = parseInt(`${yearCheck}${birth.substring(0, 2)}`);
    const age = parseInt(dayjs().format('YYYY')) - year + 1;

    if (decade) {
        return age;
    } else {
        return Math.floor(age / 10) * 10;
    }
};

export const infoFromReqHeader = (req: any): { host: string; protocol: string } => {
    const protocol = req.headers.referer.split('://')[0];
    const host = req.headers.host;

    return {
        host,
        protocol,
    };
};

export const addHttp = (url: string): string => {
    const hasProtocol = /^(https?:\/\/)/i.test(url);
    if (!hasProtocol) {
        return 'http://' + url;
    }
    return url;
};

export const firstUpperString = (str: string): string => {
    const firstChar = str.charAt(0);
    const others = str.slice(1);
    return firstChar.toUpperCase() + others;
};

// 엑셀 다운로드 for API Route
export const excelDown = (fileName = 'excelData', dataList: any[], res: any): void => {
    const excelBuffer = excelDownToBuffer(dataList);
    res.setHeader('Content-Disposition', `attachment; filename=${encodeURIComponent(fileName)}.xlsx`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Length', excelBuffer.length.toString());

    res.status(200).send(excelBuffer);
    return;
};

export const excelDownToBuffer = (dataList: any[]): Buffer => {
    const workbook = XLSX.utils.book_new();
    const sheet = XLSX.utils.json_to_sheet([...dataList]);
    XLSX.utils.book_append_sheet(workbook, sheet, 'Sheet1');
    return XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });
};

export const fetchWithTimeout = async (
    resource: string,
    options: {
        timeout?: number;
        [key: string]: any;
    } = {}
): Promise<Response> => {
    const { timeout = 5000, ...restOptions } = options;

    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        return await fetch(resource, {
            ...restOptions,
            signal: controller.signal,
        });
    } catch (error) {
        if (controller.signal.aborted) {
            throw new Error(`Request timed out after ${timeout}ms`);
        }
        throw error;
    } finally {
        clearTimeout(id);
    }
};

export const numberWithCommas = (x: number) => {
    return _.isNumber(x) ? x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '0';
};

export const exportFormData = (formData: FormData) => {
    const formDataObj = {};
    //@ts-ignore
    for (const [key, value] of formData.entries()) {
        //@ts-ignore
        formDataObj[key] = value;
    }

    return formDataObj;
};
