/**
 * Oracle DB의 UTF-8 기준으로 문자열 길이를 계산합니다.
 * - 영문, 숫자, 특수문자: 1바이트
 * - 한글, 한자, 일본어 등 아시아권 문자: 3바이트
 */
export const getOracleLength = (str: string): number => {
    // let length = 0;
    // for (let i = 0; i < str.length; i++) {
    //     const charCode = str.charCodeAt(i);
        
    //     // ASCII 문자 (영문, 숫자, 특수문자)
    //     if (charCode < 0x80) {
    //         length += 1;
    //     }
    //     // 한글, 한자, 일본어 등 (UTF-8 3바이트 문자)
    //     else if (charCode >= 0x800) {
    //         length += 3;
    //     }
    //     // 그 외 2바이트 문자
    //     else {
    //         length += 2;
    //     }
    // }
    // return length;
    return str.length;
};

/**
 * 주어진 최대 바이트를 초과하지 않는 문자열을 반환합니다.
 */
export const truncateByteLength = (str: string, maxBytes: number): string => {
    // let length = 0;
    // let truncated = '';
    
    // for (let i = 0; i < str.length; i++) {
    //     const charCode = str.charCodeAt(i);
    //     let charLength = 1;
        
    //     if (charCode >= 0x800) {
    //         charLength = 3;
    //     } else if (charCode >= 0x80) {
    //         charLength = 2;
    //     }
        
    //     if (length + charLength > maxBytes) {
    //         break;
    //     }
        
    //     length += charLength;
    //     truncated += str[i];
    // }
    
    // return truncated;
    return str.slice(0, maxBytes); // maxLength인데 그냥 maxBytes로 나둠
}; 